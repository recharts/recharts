import{R as e}from"./iframe-Dg962OOE.js";import{R as a}from"./zIndexSlice-NEUv1nSG.js";import{C as p}from"./ComposedChart-Bux-s6Dg.js";import{p as s}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-DpMLoSlY.js";import{X as f}from"./XAxis-B4eBpFhr.js";import{Y as l}from"./YAxis-BvoU4DF0.js";import{L as d}from"./Line-DUqg3sDT.js";import{R as h}from"./ReferenceLine-IMbJj5Ch.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Dk372i2S.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-BNgRbfxm.js";import"./index-DsC_2qE7.js";import"./index-CYxIf5h3.js";import"./RechartsWrapper-h6FxJx0I.js";import"./axisSelectors-DHXsc6dX.js";import"./polarAxisSelectors-BqEi16ba.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-BkEah9JZ.js";import"./index-C4iOi5-m.js";import"./index-BgHSLIrK.js";import"./renderedTicksSlice-BSynn5Xr.js";import"./index-CNAJWgRh.js";import"./fillDefinitions-DRAvggfX.js";import"./CartesianChart-CuFCngbl.js";import"./chartDataContext-DLlBwovh.js";import"./CategoricalChart-ZJNf7ers.js";import"./CartesianAxis-eMhrNBLc.js";import"./Layer-CyG9CQx4.js";import"./Text-B_LuojxQ.js";import"./ZIndexLayer-Bzv5NFAf.js";import"./Label-6z6vnijk.js";import"./types-B5Jiho_R.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getRadiusAndStrokeWidthFromDot-ttyw2wX1.js";import"./Curve-ut59z3Ex.js";import"./step-xmw-RAxf.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-B6vsLUn3.js";import"./useAnimationId-B_p9iaPp.js";import"./dataEntryStyles-g17TAK6Z.js";import"./ActivePoints-D3FQucVp.js";import"./Dot-NrzofYqF.js";import"./activeStyles-CNe184qR.js";import"./Symbols-Cu0ntohX.js";import"./symbol-Bqzk9znQ.js";import"./ErrorBarContext-BR_4YG5f.js";import"./SetGraphicalItem-0za3WpfG.js";import"./ActiveShapeUtils-BACljKSu.js";import"./useEffectiveDataKey-kM_jF42p.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:w,within:v}=__STORYBOOK_MODULE_TEST__,we={title:"Examples/cartesian/ReferenceLine/ReferenceLineIfOverflow"},t={render:()=>e.createElement(a,{width:"100%",height:500},e.createElement(p,{data:s,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(h,{ifOverflow:"extendDomain",y:1700}))),play:async({canvasElement:i})=>{const{findByText:m}=v(i);w(await m("1800")).toBeInTheDocument()}},ve=["IfOverflow"];var r,o,n;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
