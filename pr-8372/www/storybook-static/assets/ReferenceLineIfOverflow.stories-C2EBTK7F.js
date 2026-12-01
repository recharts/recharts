import{R as e}from"./iframe-EWH5tshr.js";import{R as a}from"./zIndexSlice-C3ThPeXk.js";import{C as p}from"./ComposedChart-BsAvRHbh.js";import{p as s}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-C4TTLz4M.js";import{X as f}from"./XAxis-BtVqpkkr.js";import{Y as l}from"./YAxis-D4yE4xYH.js";import{L as d}from"./Line-B9j51-UK.js";import{R as h}from"./ReferenceLine-DKWIDJNf.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DmIMyfPx.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-BumURjDS.js";import"./index-CcQLDyIr.js";import"./index-DM2dexhH.js";import"./RechartsWrapper-sSwAU7VX.js";import"./axisSelectors-D1V0zpbG.js";import"./polarAxisSelectors-B6BZTlYm.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-7-XvlrJG.js";import"./index-Ce8fsTWO.js";import"./index-Ckn__etI.js";import"./renderedTicksSlice-un00eF7I.js";import"./index-BuNSL7Yk.js";import"./fillDefinitions-nGwKOL60.js";import"./CartesianChart-PqvMzzvx.js";import"./chartDataContext-DzGyUvMm.js";import"./CategoricalChart-Cq5-ArI0.js";import"./CartesianAxis-CiHQXf6A.js";import"./Layer-BcvZMeG6.js";import"./Text-CI91-7--.js";import"./ZIndexLayer-WSJOtZ9l.js";import"./Label-WpjJqoZE.js";import"./types-LLdztN5M.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./getRadiusAndStrokeWidthFromDot-_qvB4qOK.js";import"./Curve-CyhSgaUK.js";import"./step-C0DzP1xS.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-CihaVp1D.js";import"./dataEntryStyles-B5VQMlc3.js";import"./ActivePoints-BPX6hGKs.js";import"./Dot-B98Mc0N4.js";import"./activeStyles-DXqtIioo.js";import"./useAnimationId-peK3Or-f.js";import"./Symbols-Chs7ZlYW.js";import"./symbol-C_VWtPQb.js";import"./ErrorBarContext-DR6vKcIh.js";import"./SetGraphicalItem-BBVnV8SD.js";import"./ActiveShapeUtils-9tYo9Qqo.js";import"./useEffectiveDataKey-CypLMPTS.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:w,within:v}=__STORYBOOK_MODULE_TEST__,ve={title:"Examples/cartesian/ReferenceLine/ReferenceLineIfOverflow"},t={render:()=>e.createElement(a,{width:"100%",height:500},e.createElement(p,{data:s,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(h,{ifOverflow:"extendDomain",y:1700}))),play:async({canvasElement:i})=>{const{findByText:m}=v(i);w(await m("1800")).toBeInTheDocument()}},ye=["IfOverflow"];var r,o,n;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
