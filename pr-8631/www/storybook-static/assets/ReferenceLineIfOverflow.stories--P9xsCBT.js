import{R as e}from"./iframe-CMgWuG5o.js";import{R as a}from"./zIndexSlice-DPV77uGV.js";import{C as p}from"./ComposedChart-DfMIWfXV.js";import{p as s}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-DGBgdUdp.js";import{X as f}from"./XAxis-jMcaALF_.js";import{Y as l}from"./YAxis-CkFKIZZp.js";import{L as d}from"./Line-xePeJQk8.js";import{R as h}from"./ReferenceLine-BkbeRZK0.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-B1w2pSNC.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-CROfrdH2.js";import"./index-umjJUOKA.js";import"./index-H1liPWUn.js";import"./RechartsWrapper-D6nUhMKf.js";import"./axisSelectors-CxEkDYUk.js";import"./polarAxisSelectors-CUM6vVkz.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-BF23ZtNP.js";import"./index-Ctf-h0uP.js";import"./renderedTicksSlice-COfNDnVj.js";import"./index-D89kGAbZ.js";import"./fillDefinitions-KNt11l42.js";import"./CartesianChart-BzvurQRP.js";import"./chartDataContext-BHkOk9-2.js";import"./CategoricalChart-D4tEdBfQ.js";import"./CartesianAxis-B8_aERd0.js";import"./tags-1ets24TJ.js";import"./Layer-DFSmJ7gE.js";import"./Text-8p0yBSah.js";import"./ZIndexLayer-Bd4ZLqKb.js";import"./Label-CWaUQSWw.js";import"./types-BEG6rAjA.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getRadiusAndStrokeWidthFromDot-Cb6TOGel.js";import"./Curve-CPXFvmcu.js";import"./step-BgrDou5W.js";import"./path-BBMZd4YL.js";import"./useAnimationId-AsQTRg6n.js";import"./dataEntryStyles-D_M9v0WP.js";import"./ActivePoints-kUdoE4xR.js";import"./Dot-B0RqxzM6.js";import"./activeStyles-DnYskYKf.js";import"./Symbols-CFI3BHgp.js";import"./symbol-CVTclEEu.js";import"./ErrorBarContext-ZL4zOdfp.js";import"./SetGraphicalItem-DfXB_crh.js";import"./ActiveShapeUtils-DRIiC2F6.js";import"./useEffectiveDataKey-DlOdJhIo.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:w,within:v}=__STORYBOOK_MODULE_TEST__,we={title:"Examples/cartesian/ReferenceLine/ReferenceLineIfOverflow"},t={render:()=>e.createElement(a,{width:"100%",height:500},e.createElement(p,{data:s,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(h,{ifOverflow:"extendDomain",y:1700}))),play:async({canvasElement:i})=>{const{findByText:m}=v(i);w(await m("1800")).toBeInTheDocument()}},ve=["IfOverflow"];var r,o,n;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
