import{R as e}from"./iframe-B_uPn9bG.js";import{R as a}from"./zIndexSlice-CuDQmpMJ.js";import{C as p}from"./ComposedChart-CEhURTmJ.js";import{p as s}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-Jm4aaXrT.js";import{X as f}from"./XAxis-B_0-STYe.js";import{Y as l}from"./YAxis-OGgCrdjl.js";import{L as d}from"./Line-F0S-7B7a.js";import{R as h}from"./ReferenceLine-Cat4giDt.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-D9mgShxD.js";import"./get-CjriyByo.js";import"./redux-toolkit.esm--yLHUBGv.js";import"./index-DJpwXw-W.js";import"./index-DJv-wBOo.js";import"./RechartsWrapper-9qf739kQ.js";import"./axisSelectors-Bak3mNNX.js";import"./polarAxisSelectors-B6moUGe2.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dr_Sv6iM.js";import"./index-BWDCo9pX.js";import"./index-mqoT-TYz.js";import"./renderedTicksSlice-k-amvS1J.js";import"./index-Bj-j5vI-.js";import"./fillDefinitions-DQbfkwNN.js";import"./CartesianChart-B4RZfvSe.js";import"./chartDataContext-Do3DLpRu.js";import"./CategoricalChart-CZZs61z5.js";import"./CartesianAxis-D1Ka-rrL.js";import"./Layer--XHoncsl.js";import"./Text-Wgf0Ec7A.js";import"./ZIndexLayer-DORQRP57.js";import"./Label-CnzuQqb0.js";import"./types-B6YFCEnB.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./getRadiusAndStrokeWidthFromDot-DQdunC59.js";import"./Curve-BU05TiPn.js";import"./step-CrkIWiXR.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-D4Wl-1rM.js";import"./dataEntryStyles-B7FHIT6_.js";import"./ActivePoints-B-1Mcx70.js";import"./Dot-BdEy85DG.js";import"./activeStyles-DW7ljsaC.js";import"./useAnimationId-C3W-xfHh.js";import"./Symbols-D4E2a7G9.js";import"./symbol-CyzOz5sR.js";import"./ErrorBarContext-Dvh0nywF.js";import"./SetGraphicalItem-DS73EVe5.js";import"./ActiveShapeUtils-DTY_zhCi.js";import"./useEffectiveDataKey-Dt6OHyyu.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:w,within:v}=__STORYBOOK_MODULE_TEST__,ve={title:"Examples/cartesian/ReferenceLine/ReferenceLineIfOverflow"},t={render:()=>e.createElement(a,{width:"100%",height:500},e.createElement(p,{data:s,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(h,{ifOverflow:"extendDomain",y:1700}))),play:async({canvasElement:i})=>{const{findByText:m}=v(i);w(await m("1800")).toBeInTheDocument()}},ye=["IfOverflow"];var r,o,n;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
