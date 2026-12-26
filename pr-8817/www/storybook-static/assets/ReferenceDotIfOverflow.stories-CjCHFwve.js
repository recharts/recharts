import{R as e}from"./iframe-D_xwhJzd.js";import{R as m}from"./zIndexSlice-Ml2sXxYI.js";import{C as s}from"./ComposedChart-OBEogDZe.js";import{p}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-lHteCwsz.js";import{X as f}from"./XAxis-DJ2j8wc6.js";import{Y as l}from"./YAxis-BlylEHsc.js";import{R as d}from"./ReferenceDot-quOhmCC4.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Cy1AR6N7.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-zjbI3I_d.js";import"./index-DF7njhfL.js";import"./index-ChbpWzcJ.js";import"./RechartsWrapper-Xb-iTo0V.js";import"./axisSelectors-DBQKGx0e.js";import"./polarAxisSelectors-DLEEf3Ov.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-CJO0VnDb.js";import"./index-4guEvfL3.js";import"./renderedTicksSlice-A4YODRGJ.js";import"./index-D83UqydG.js";import"./fillDefinitions-CfL5MHbr.js";import"./CartesianChart-CLqxz7cY.js";import"./chartDataContext-2rYW_uzN.js";import"./CategoricalChart-CBiA3Cr0.js";import"./CartesianAxis-BTIV8mMa.js";import"./tags-1ets24TJ.js";import"./Layer-CqN2o7Ll.js";import"./Text-DhsVUAgr.js";import"./ZIndexLayer-Dtr-4hTx.js";import"./Label-BrUGeWUJ.js";import"./types-BLT8LD7A.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Dot-D2hES-7K.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:h,within:w}=__STORYBOOK_MODULE_TEST__,$={title:"Examples/cartesian/Reference Dot/If Overflow"},t={render:()=>e.createElement(m,{width:"100%",height:500},e.createElement(s,{data:p,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{ifOverflow:"extendDomain",x:"Page E",y:1700,r:100}))),play:async({canvasElement:a})=>{const{findByText:i}=w(a);h(await i("1800")).toBeInTheDocument()}},ee=["IfOverflow"];var r,n,o;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
