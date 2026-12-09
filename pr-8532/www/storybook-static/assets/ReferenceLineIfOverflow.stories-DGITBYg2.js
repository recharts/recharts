import{R as e}from"./iframe-BvGHkup2.js";import{R as a}from"./zIndexSlice-BINtkx3K.js";import{C as p}from"./ComposedChart-BlVa1U95.js";import{p as s}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-NOpfisLp.js";import{X as f}from"./XAxis-BKw4eDhf.js";import{Y as l}from"./YAxis-CxhotR8h.js";import{L as d}from"./Line-BcSoSsMX.js";import{R as h}from"./ReferenceLine-BXFMNVJ3.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BZ4U9fE9.js";import"./get-DleaNqK5.js";import"./redux-toolkit.esm-CBK8kW52.js";import"./index-C0nwlgRz.js";import"./index-C8F4uwsw.js";import"./RechartsWrapper-BGXi_px_.js";import"./axisSelectors-BJT7H4_l.js";import"./polarAxisSelectors-BhwwkUxx.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-DieDnYAF.js";import"./index-CNz-YkFC.js";import"./renderedTicksSlice-B_FuVosc.js";import"./index-B4baU4AU.js";import"./fillDefinitions-C3Faix98.js";import"./CartesianChart-eNtA-rs3.js";import"./chartDataContext-d6N_KQt-.js";import"./CategoricalChart-DSb1brjI.js";import"./CartesianAxis-CK2s0UM9.js";import"./Layer-CJy1a1aZ.js";import"./Text-BZdRNPF_.js";import"./ZIndexLayer-4HYabSFe.js";import"./Label-9aD-kQ5V.js";import"./types-BceUJtiK.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./tags-DEgQpUev.js";import"./getRadiusAndStrokeWidthFromDot-DJcUhQXU.js";import"./Curve-DhVnuCuX.js";import"./step-CAqkzHCw.js";import"./path-BBMZd4YL.js";import"./useAnimationId-0S5hWBb2.js";import"./dataEntryStyles-BUAx3jRf.js";import"./ActivePoints-CzMksm69.js";import"./Dot-DqJo5T8_.js";import"./activeStyles-BrxISjQj.js";import"./Symbols-lF5ALsrd.js";import"./symbol-DdpJzpT-.js";import"./ErrorBarContext-D1YywajL.js";import"./SetGraphicalItem-B4pxlTWY.js";import"./ActiveShapeUtils-CZ0umqyj.js";import"./useEffectiveDataKey-JZPsWZop.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:w,within:v}=__STORYBOOK_MODULE_TEST__,we={title:"Examples/cartesian/ReferenceLine/ReferenceLineIfOverflow"},t={render:()=>e.createElement(a,{width:"100%",height:500},e.createElement(p,{data:s,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(h,{ifOverflow:"extendDomain",y:1700}))),play:async({canvasElement:i})=>{const{findByText:m}=v(i);w(await m("1800")).toBeInTheDocument()}},ve=["IfOverflow"];var r,o,n;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
}`,...(n=(o=t.parameters)==null?void 0:o.docs)==null?void 0:n.source}}};export{t as IfOverflow,ve as __namedExportsOrder,we as default};
