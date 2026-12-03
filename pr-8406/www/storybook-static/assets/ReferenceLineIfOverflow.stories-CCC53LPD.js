import{R as e}from"./iframe-xSamMAt2.js";import{R as a}from"./zIndexSlice-B6D6nz-k.js";import{C as p}from"./ComposedChart-C7a_sLpP.js";import{p as s}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-B4aimlQm.js";import{X as f}from"./XAxis-BWXm8WcY.js";import{Y as l}from"./YAxis-5PmpudOZ.js";import{L as d}from"./Line-TMllpal6.js";import{R as h}from"./ReferenceLine-lU5DDT_I.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CtACSbDX.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-CSe0YdrT.js";import"./index-BzYhw7Lt.js";import"./index-CWLdq_UW.js";import"./RechartsWrapper-D6nDSK0V.js";import"./axisSelectors-DpYndHRi.js";import"./polarAxisSelectors-YAUNslfK.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DFzsg-L-.js";import"./index-CEUvqRlK.js";import"./index-COYBghZ-.js";import"./renderedTicksSlice-CDedQplA.js";import"./index-l1LLXQv5.js";import"./fillDefinitions-DCVd5027.js";import"./CartesianChart-DeImSvwo.js";import"./chartDataContext-Cw90ouW-.js";import"./CategoricalChart-hgi4u2Cj.js";import"./CartesianAxis-BmjIZ0ze.js";import"./Layer-CTGc-K0x.js";import"./Text-Bj5BgFXV.js";import"./ZIndexLayer-CcrcQCA5.js";import"./Label-BmcTDRwN.js";import"./types-Dtqsw26i.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./getRadiusAndStrokeWidthFromDot-CJL8Ut-m.js";import"./Curve-DX4EHsBg.js";import"./step-CGNkKFow.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-C-5zgueW.js";import"./dataEntryStyles-7xRwLWjJ.js";import"./ActivePoints-o7DdhO5e.js";import"./Dot-ByAvfgcx.js";import"./activeStyles-DhY_mseZ.js";import"./useAnimationId-MZK6ttd2.js";import"./Symbols-8NcEaW1n.js";import"./symbol-CaD_siND.js";import"./ErrorBarContext-DbhMGC4y.js";import"./SetGraphicalItem-Jn4xtAjv.js";import"./ActiveShapeUtils-8tt5vLaA.js";import"./useEffectiveDataKey-Cw5fZiBr.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:w,within:v}=__STORYBOOK_MODULE_TEST__,ve={title:"Examples/cartesian/ReferenceLine/ReferenceLineIfOverflow"},t={render:()=>e.createElement(a,{width:"100%",height:500},e.createElement(p,{data:s,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(h,{ifOverflow:"extendDomain",y:1700}))),play:async({canvasElement:i})=>{const{findByText:m}=v(i);w(await m("1800")).toBeInTheDocument()}},ye=["IfOverflow"];var r,o,n;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
