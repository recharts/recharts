import{R as e}from"./iframe-CR_mcCfX.js";import{R as a}from"./zIndexSlice-Dhwc0Z2w.js";import{C as p}from"./ComposedChart-qTEEY_xq.js";import{p as s}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-BW949LS9.js";import{X as f}from"./XAxis-CFAagNe3.js";import{Y as l}from"./YAxis-C0s_3pLA.js";import{L as d}from"./Line-CxPNv4lx.js";import{R as h}from"./ReferenceLine-C0-vlVIf.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-C671DHTY.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-Chotl_Iu.js";import"./index-DUc49uKa.js";import"./index-CqntDMgy.js";import"./RechartsWrapper-D3_sYcZy.js";import"./axisSelectors-CcjoELCa.js";import"./polarAxisSelectors-D60fwHvH.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DU15QziJ.js";import"./index-DqjZ011Z.js";import"./index-DKvRy9jC.js";import"./renderedTicksSlice-DTnkwMNf.js";import"./index-CzVEv2px.js";import"./fillDefinitions-C1lR_GlI.js";import"./CartesianChart-BJLGOx_5.js";import"./chartDataContext-CfQarzpj.js";import"./CategoricalChart-3xpfRX9h.js";import"./CartesianAxis-BwLKRNBp.js";import"./Layer-CRIJ0DFL.js";import"./Text-KuYHcGmU.js";import"./ZIndexLayer-ClKWA6Le.js";import"./Label-CJboekBr.js";import"./types-CcYFXYXb.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./getRadiusAndStrokeWidthFromDot-CPJgSP3o.js";import"./Curve-Bo1E51NU.js";import"./step-OmlKUwtd.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-BZUQw5PE.js";import"./dataEntryStyles-Dflowiem.js";import"./ActivePoints-BpKIu6KD.js";import"./Dot-Bx4pNH8-.js";import"./activeStyles-B8X_yZn6.js";import"./useAnimationId-BdxUM0ee.js";import"./Symbols-Bw1GCRX-.js";import"./symbol-7NLt7Jde.js";import"./ErrorBarContext-B7_eABe4.js";import"./SetGraphicalItem-D2joIyjr.js";import"./ActiveShapeUtils-BC7IwFq7.js";import"./useEffectiveDataKey-Ciy6JbEL.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:w,within:v}=__STORYBOOK_MODULE_TEST__,ve={title:"Examples/cartesian/ReferenceLine/ReferenceLineIfOverflow"},t={render:()=>e.createElement(a,{width:"100%",height:500},e.createElement(p,{data:s,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(h,{ifOverflow:"extendDomain",y:1700}))),play:async({canvasElement:i})=>{const{findByText:m}=v(i);w(await m("1800")).toBeInTheDocument()}},ye=["IfOverflow"];var r,o,n;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
