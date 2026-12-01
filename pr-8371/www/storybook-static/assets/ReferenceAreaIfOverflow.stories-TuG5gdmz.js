import{R as e}from"./iframe-BDUySw3l.js";import{R as s}from"./zIndexSlice-C_7lh4Wg.js";import{C as p}from"./ComposedChart-jxQq1ouO.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as f}from"./CartesianGrid-8bMMf-GT.js";import{X as d}from"./XAxis-CX-QUZ7Y.js";import{Y as l}from"./YAxis-7KxFopYN.js";import{R as h}from"./ReferenceArea-WbTbMJYg.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-0ixHxf-H.js";import"./get-CjriyByo.js";import"./redux-toolkit.esm-Cuc3oFEO.js";import"./index-C3A0Hel3.js";import"./index-Bicijyr7.js";import"./RechartsWrapper-BKr-0e-0.js";import"./axisSelectors-CZ3mCvOT.js";import"./polarAxisSelectors-DPMdXmRJ.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-BjeBO0kv.js";import"./index-TfJUFk4G.js";import"./index-CdtIHqi9.js";import"./renderedTicksSlice-DbsvDVCB.js";import"./index-CZ831hkK.js";import"./fillDefinitions-DlgJFpTY.js";import"./CartesianChart-B_S3e74e.js";import"./chartDataContext-Ce1u7xqP.js";import"./CategoricalChart-Kvl-3GNt.js";import"./CartesianAxis-CVT2cKtG.js";import"./Layer-DX0__FGy.js";import"./Text-COP-V1xI.js";import"./ZIndexLayer-C9j5wzfP.js";import"./Label-Cewph50D.js";import"./types-BcKpTTNY.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./Rectangle-Cy8oPiiH.js";import"./useAnimationId-CowmPo_3.js";import"./util-Dxo8gN5i.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:n,within:x}=__STORYBOOK_MODULE_TEST__,te={title:"Examples/cartesian/Reference Area/If Overflow"},t={render:()=>e.createElement(s,{width:"100%",height:500},e.createElement(p,{data:c,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(f,{strokeDasharray:"3 3"}),e.createElement(d,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(h,{x1:"Page B",x2:"Page E",y1:1890,y2:-1e3,stroke:"red",strokeOpacity:.3,ifOverflow:"extendDomain"}))),play:async({canvasElement:m})=>{const{findByText:r}=x(m);n(await r("1900")).toBeInTheDocument(),n(await r("-950")).toBeInTheDocument()}},re=["IfOverflow"];var o,a,i;t.parameters={...t.parameters,docs:{...(o=t.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
          <ReferenceArea x1="Page B" x2="Page E" y1={1890} y2={-1000} stroke="red" strokeOpacity={0.3} ifOverflow="extendDomain" />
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
    expect(await findByText('1900')).toBeInTheDocument();
    expect(await findByText('-950')).toBeInTheDocument();
  }
}`,...(i=(a=t.parameters)==null?void 0:a.docs)==null?void 0:i.source}}};export{t as IfOverflow,re as __namedExportsOrder,te as default};
