import{R as e}from"./iframe-BETZ-4D7.js";import{R as a}from"./zIndexSlice-BOeEsBnV.js";import{C as p}from"./ComposedChart-UvkZD9Dp.js";import{p as s}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-CYMoG3a-.js";import{X as f}from"./XAxis-BTWvYAqE.js";import{Y as l}from"./YAxis-jq8bb0Db.js";import{L as d}from"./Line-BKrnAdRS.js";import{R as h}from"./ReferenceLine-SkHwxQtZ.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DqedlNHT.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-Cd7PqgS1.js";import"./index-DaRVNCLt.js";import"./index-RT45CNzV.js";import"./RechartsWrapper-Cjcenyeu.js";import"./axisSelectors-Boajpc54.js";import"./polarAxisSelectors-C8XZUEjR.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-g4so6C3-.js";import"./index-CBBoO21h.js";import"./index-BKRWBsbj.js";import"./renderedTicksSlice-BcBUcGqA.js";import"./index-CWRBidZ4.js";import"./fillDefinitions-BdxUoody.js";import"./CartesianChart-CEUOVzVo.js";import"./chartDataContext-C9hBMRwd.js";import"./CategoricalChart-vVN2z9as.js";import"./CartesianAxis-ZWydlSpG.js";import"./Layer-C-T6VoOK.js";import"./Text-gQtP3sNl.js";import"./ZIndexLayer-C12PxuCQ.js";import"./Label-CftczS_2.js";import"./types-Bd0hww1r.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./getRadiusAndStrokeWidthFromDot-jphEXmAy.js";import"./Curve-CpMTRXJ0.js";import"./step-DExBlXFX.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-v1jHfdpn.js";import"./dataEntryStyles-hiBXH3OP.js";import"./ActivePoints-BlRMrI1X.js";import"./Dot-C2wwt_Jh.js";import"./activeStyles-BsKjF71r.js";import"./useAnimationId-Drd9Mgqp.js";import"./Symbols-DrwBLf5H.js";import"./symbol-BRunmGDx.js";import"./ErrorBarContext-4IKFVXbf.js";import"./SetGraphicalItem-CQPdGBRE.js";import"./ActiveShapeUtils-f-k8sU8F.js";import"./useEffectiveDataKey-4xwfHtbi.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:w,within:v}=__STORYBOOK_MODULE_TEST__,ve={title:"Examples/cartesian/ReferenceLine/ReferenceLineIfOverflow"},t={render:()=>e.createElement(a,{width:"100%",height:500},e.createElement(p,{data:s,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(h,{ifOverflow:"extendDomain",y:1700}))),play:async({canvasElement:i})=>{const{findByText:m}=v(i);w(await m("1800")).toBeInTheDocument()}},ye=["IfOverflow"];var r,o,n;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
