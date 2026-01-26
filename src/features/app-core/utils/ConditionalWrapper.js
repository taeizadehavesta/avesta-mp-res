const ConditionalWrapper = ({ condition, wrapper, fallback, children }) =>
	condition ? wrapper(children) : (fallback ? fallback(children) : children);

export default ConditionalWrapper
