import{R as e}from"./iframe-Bckm5bSq.js";import{R as a}from"./zIndexSlice-Dc5JtI-c.js";import{C as p}from"./ComposedChart-9E2WPKHy.js";import{p as s}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-BlZaK0yS.js";import{X as f}from"./XAxis-ByQQOZqU.js";import{Y as l}from"./YAxis-BL4SoSjY.js";import{L as d}from"./Line-DcZhpnOt.js";import{R as h}from"./ReferenceLine-CT0TL0en.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CGI_cmml.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-99cO2mLl.js";import"./index-Cjrycft9.js";import"./index-DBP3cwFb.js";import"./RechartsWrapper-TzGSj_9B.js";import"./axisSelectors-dvWK1XrU.js";import"./polarAxisSelectors-C9Jrsgsn.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-BvBwnoAm.js";import"./index-pJuYo8T5.js";import"./index-CDbvXbZO.js";import"./renderedTicksSlice-HVGeZEO5.js";import"./index-wwkARlKu.js";import"./fillDefinitions-BEzn8evV.js";import"./CartesianChart-goz5FU2o.js";import"./chartDataContext-BUT4mBJw.js";import"./CategoricalChart-BylKW6yB.js";import"./CartesianAxis-BUUiV1vm.js";import"./Layer-DVeIVx2x.js";import"./Text-DcckGGFG.js";import"./ZIndexLayer-Ce0BzuUL.js";import"./Label-BET-qtSR.js";import"./types-CB5aRVN8.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./getRadiusAndStrokeWidthFromDot-BhVSMjcX.js";import"./Curve-HX9ilKik.js";import"./step-KZYahSzj.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-BPSXg9xx.js";import"./dataEntryStyles-BvYCFRPB.js";import"./ActivePoints-D5-nL6ix.js";import"./Dot-YcBP5Mat.js";import"./activeStyles-k8EIJGbI.js";import"./useAnimationId-DpAyyOhG.js";import"./Symbols-CXzRiPRq.js";import"./symbol-IDoegTkk.js";import"./ErrorBarContext-Bck9rqac.js";import"./SetGraphicalItem-CUP2FA63.js";import"./ActiveShapeUtils-DruZJ-Tb.js";import"./useEffectiveDataKey-C4v9YVms.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:w,within:v}=__STORYBOOK_MODULE_TEST__,ve={title:"Examples/cartesian/ReferenceLine/ReferenceLineIfOverflow"},t={render:()=>e.createElement(a,{width:"100%",height:500},e.createElement(p,{data:s,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(h,{ifOverflow:"extendDomain",y:1700}))),play:async({canvasElement:i})=>{const{findByText:m}=v(i);w(await m("1800")).toBeInTheDocument()}},ye=["IfOverflow"];var r,o,n;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
          <Line dataKey="uv" />
          <ReferenceLine ifOverflow="extendDomain" y={1700} />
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
     * assert that when ifOverflow="extendDomain" 1800 becomes the new domain y-max.
     * this test will fail when the user changes the ifOverflow arg, but it will give us confidence
     * that 'extendDomain' behavior remains the same.
     */
    expect(await findByText('1800')).toBeInTheDocument();
  }
}`,...(n=(o=t.parameters)==null?void 0:o.docs)==null?void 0:n.source}}};export{t as IfOverflow,ye as __namedExportsOrder,ve as default};
