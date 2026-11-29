import{R as e}from"./iframe-B1rh26qW.js";import{R as a}from"./zIndexSlice-mDaYgFlZ.js";import{C as p}from"./ComposedChart-DpymSh0L.js";import{p as s}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-Cp3U8H2-.js";import{X as f}from"./XAxis-DyUQVZRu.js";import{Y as l}from"./YAxis-CjnKEFA4.js";import{L as d}from"./Line-CWItODRm.js";import{R as h}from"./ReferenceLine-DY478r-5.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Ddv0H6ka.js";import"./get-CjriyByo.js";import"./redux-toolkit.esm-CStM7vcm.js";import"./index-BkLny695.js";import"./index-MACeGViL.js";import"./RechartsWrapper-C7_2bUi3.js";import"./axisSelectors-DBxyQiC8.js";import"./polarAxisSelectors-CNE2gBU_.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-ofJedHDY.js";import"./index-DlcTQlGm.js";import"./index-CwrkLW2j.js";import"./renderedTicksSlice-C5FwlGON.js";import"./index-lGbgSyl6.js";import"./fillDefinitions-CB6ODKpU.js";import"./CartesianChart-BoO7uN4R.js";import"./chartDataContext-B2Ghfr9a.js";import"./CategoricalChart-BoRiGxtj.js";import"./CartesianAxis-BMOxvPm7.js";import"./Layer-Cv8DtRp2.js";import"./Text-DCOL0BFE.js";import"./ZIndexLayer-BrFJwXPf.js";import"./Label-fbl5B6nE.js";import"./types-CAdpgzKq.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./getRadiusAndStrokeWidthFromDot-BEdMPbom.js";import"./Curve--ePLOkjK.js";import"./step-CJynUSv_.js";import"./path-BBMZd4YL.js";import"./dataEntryStyles-CWEXq3fG.js";import"./ActivePoints-G8HUSxQX.js";import"./Dot-DoLapO-Q.js";import"./activeStyles-DKf40fOA.js";import"./useAnimationId-BR5hZ7pm.js";import"./Symbols-CJlmdDUA.js";import"./symbol-Pp9KhHFU.js";import"./ErrorBarContext-rb27wD4A.js";import"./SetGraphicalItem-DFewucHT.js";import"./ActiveShapeUtils-Cfi_X05V.js";import"./useEffectiveDataKey-CKAeLjpW.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:w,within:v}=__STORYBOOK_MODULE_TEST__,we={title:"Examples/cartesian/ReferenceLine/ReferenceLineIfOverflow"},t={render:()=>e.createElement(a,{width:"100%",height:500},e.createElement(p,{data:s,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(h,{ifOverflow:"extendDomain",y:1700}))),play:async({canvasElement:i})=>{const{findByText:m}=v(i);w(await m("1800")).toBeInTheDocument()}},ve=["IfOverflow"];var r,o,n;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
