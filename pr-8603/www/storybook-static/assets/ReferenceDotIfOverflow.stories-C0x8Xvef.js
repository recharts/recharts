import{R as e}from"./iframe-DffnPN3Y.js";import{R as m}from"./zIndexSlice-CTQkZ4x2.js";import{C as s}from"./ComposedChart-cR0gi9jf.js";import{p}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-2cWxrIOn.js";import{X as f}from"./XAxis-DgsY0-yi.js";import{Y as l}from"./YAxis-Chb7mDZK.js";import{R as d}from"./ReferenceDot-CSKT1JUL.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DdfH7rS-.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-CZeOgQH8.js";import"./index-BCm3qEyW.js";import"./index-BiZDg734.js";import"./RechartsWrapper-CRmi6z0E.js";import"./axisSelectors-DIwkjS3z.js";import"./polarAxisSelectors-BzMdEak7.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-EOlUdbTj.js";import"./index-DVyYvEbO.js";import"./renderedTicksSlice-62UAK5Aj.js";import"./index-B-X_Xmgq.js";import"./fillDefinitions-CwIxYpIg.js";import"./CartesianChart-C8SZSQlc.js";import"./chartDataContext-ByoFagNN.js";import"./CategoricalChart-D3gIGPw5.js";import"./CartesianAxis-BKY-RN-p.js";import"./tags-1ets24TJ.js";import"./Layer-BRoSoKk9.js";import"./Text-Bk10xAvL.js";import"./ZIndexLayer-Bzdo0YUk.js";import"./Label-BzxYTUUg.js";import"./types-DzOVUO01.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Dot-CX9F2hrN.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:h,within:w}=__STORYBOOK_MODULE_TEST__,$={title:"Examples/cartesian/Reference Dot/If Overflow"},t={render:()=>e.createElement(m,{width:"100%",height:500},e.createElement(s,{data:p,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{ifOverflow:"extendDomain",x:"Page E",y:1700,r:100}))),play:async({canvasElement:a})=>{const{findByText:i}=w(a);h(await i("1800")).toBeInTheDocument()}},ee=["IfOverflow"];var r,n,o;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
  render: () => {
    return <ResponsiveContainer width="100%" height={500}>
        <ComposedChart data={pageData} margin={{
        top: 5,
        right: 30,
        left: 20,
        bottom: 5
      }}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis type="number" />
          <ReferenceDot ifOverflow="extendDomain" x="Page E" y={1700} r={100} />
        </ComposedChart>
      </ResponsiveContainer>;
  },
  play: async ({
    canvasElement
  }: {
    canvasElement: HTMLElement;
  }) => {
    const {
      findByText
    } = within(canvasElement);
    /**
     * assert that when ifOverflow="extendDomain" 1900 becomes the new domain y-max.
     * this test will fail when the user changes the ifOverflow arg, but it will give us confidence
     * that 'extendDomain' behavior remains the same.
     */
    expect(await findByText('1800')).toBeInTheDocument();
  }
}`,...(o=(n=t.parameters)==null?void 0:n.docs)==null?void 0:o.source}}};export{t as IfOverflow,ee as __namedExportsOrder,$ as default};
