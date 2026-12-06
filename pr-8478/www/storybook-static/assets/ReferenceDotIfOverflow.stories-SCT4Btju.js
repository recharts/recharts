import{R as e}from"./iframe-Cj0Sfzfp.js";import{R as m}from"./zIndexSlice-L2Gg6a5O.js";import{C as s}from"./ComposedChart-CYNr76_A.js";import{p}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-CwG63p6p.js";import{X as f}from"./XAxis-ybxxusJj.js";import{Y as l}from"./YAxis-DkKsfIHG.js";import{R as d}from"./ReferenceDot-CvBzuRVM.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Dd-m7H8d.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-DeRJgS-U.js";import"./index-Bw2IwkXu.js";import"./index-DZpI-JJO.js";import"./RechartsWrapper-BdnjrGGe.js";import"./axisSelectors-BQpPxuA3.js";import"./polarAxisSelectors-_aKU8efK.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-CnBcGPCa.js";import"./index-BZnE1LoA.js";import"./index-QDSrjLxO.js";import"./renderedTicksSlice-CGtENkhG.js";import"./index-CMKtQPcB.js";import"./fillDefinitions-CPBMySYV.js";import"./CartesianChart-DAV367Ig.js";import"./chartDataContext-zQffChOY.js";import"./CategoricalChart-2FJKxXry.js";import"./CartesianAxis-D6zlkVPY.js";import"./Layer--iYCqVGs.js";import"./Text-Dmti1nfk.js";import"./ZIndexLayer-C5ZqiGx0.js";import"./Label-CYK0pNTO.js";import"./types-BTOK3bfD.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./Dot-CVZYOwfS.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:h,within:w}=__STORYBOOK_MODULE_TEST__,$={title:"Examples/cartesian/Reference Dot/If Overflow"},t={render:()=>e.createElement(m,{width:"100%",height:500},e.createElement(s,{data:p,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{ifOverflow:"extendDomain",x:"Page E",y:1700,r:100}))),play:async({canvasElement:a})=>{const{findByText:i}=w(a);h(await i("1800")).toBeInTheDocument()}},ee=["IfOverflow"];var r,n,o;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
