import{R as e}from"./iframe-BKG3IGmU.js";import{R as a}from"./zIndexSlice-muxjTWyS.js";import{C as p}from"./ComposedChart-ByJxo8t2.js";import{p as s}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-pJrSeiLM.js";import{X as f}from"./XAxis-B5HdvtZu.js";import{Y as l}from"./YAxis-b_5vIx0u.js";import{L as d}from"./Line-CsoZOPXY.js";import{R as h}from"./ReferenceLine-CnTAMsOf.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BznPM1yS.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-D4Tky7bp.js";import"./index-D6RSzI5B.js";import"./index-BO7VjlVB.js";import"./RechartsWrapper-DqXjjjN8.js";import"./axisSelectors-BeP6d98G.js";import"./polarAxisSelectors-BbIzVJ1B.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Bf5_EXdR.js";import"./index-8qcrPpx6.js";import"./index-Da34f8Un.js";import"./renderedTicksSlice-lbS77qPA.js";import"./index-yE-Zlu3u.js";import"./fillDefinitions-ClzbvhSb.js";import"./CartesianChart-B5veG1C9.js";import"./chartDataContext-B25Hmun2.js";import"./CategoricalChart-CGuFzncm.js";import"./CartesianAxis-DNcVDmK5.js";import"./Layer-DHuwBt0R.js";import"./Text-OP8d_JFQ.js";import"./ZIndexLayer-Cp4ldQ6c.js";import"./Label-DCIHdWzd.js";import"./types-D1dKzUUc.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./getRadiusAndStrokeWidthFromDot-FbYoG_gT.js";import"./Curve-C223YdvJ.js";import"./step-BItUdPqc.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-KLP_awzS.js";import"./dataEntryStyles-DHIXxxSg.js";import"./ActivePoints-B-uEi1GV.js";import"./Dot-SaXKAthB.js";import"./activeStyles-CtmJXYl3.js";import"./useAnimationId-4l8SdTTY.js";import"./Symbols-Dlh_U96u.js";import"./symbol-DNQdEbb8.js";import"./ErrorBarContext-CZfbLzd7.js";import"./SetGraphicalItem-g67iWw6S.js";import"./ActiveShapeUtils-OI8AIqOn.js";import"./useEffectiveDataKey-CM29YBRL.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:w,within:v}=__STORYBOOK_MODULE_TEST__,ve={title:"Examples/cartesian/ReferenceLine/ReferenceLineIfOverflow"},t={render:()=>e.createElement(a,{width:"100%",height:500},e.createElement(p,{data:s,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(h,{ifOverflow:"extendDomain",y:1700}))),play:async({canvasElement:i})=>{const{findByText:m}=v(i);w(await m("1800")).toBeInTheDocument()}},ye=["IfOverflow"];var r,o,n;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
