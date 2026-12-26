import{R as e}from"./iframe-BgDnY-4U.js";import{R as a}from"./zIndexSlice-CNsB_bQ2.js";import{C as p}from"./ComposedChart-BvGR_CTa.js";import{p as s}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-Ce1E_OWl.js";import{X as f}from"./XAxis-vdbyRxt7.js";import{Y as l}from"./YAxis-CzvmV4u_.js";import{L as d}from"./Line-C9Zmx_up.js";import{R as h}from"./ReferenceLine-D5N_A8SW.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Bt_rqRNe.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-DSTn5yfj.js";import"./index-BFblmrJA.js";import"./index-dTGWfDUg.js";import"./RechartsWrapper-r32EpNI5.js";import"./axisSelectors-CiBQHqH8.js";import"./polarAxisSelectors-Dgvd0dNr.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-B0S4dPM4.js";import"./index-y4Ce3nEj.js";import"./renderedTicksSlice-CChtkaNs.js";import"./index-DjowfuhF.js";import"./fillDefinitions-CqJfMZvl.js";import"./CartesianChart-CIyMvx6g.js";import"./chartDataContext-BRD_E9V8.js";import"./CategoricalChart-C9ZTB9uw.js";import"./CartesianAxis-Da0r4sSG.js";import"./tags-1ets24TJ.js";import"./Layer-Cj0A-cyg.js";import"./Text-B7azt9FA.js";import"./ZIndexLayer-CAwjoRZG.js";import"./Label-BXw6EKy4.js";import"./types-CeR6UTdP.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./once-Cymp7K-m.js";import"./Curve-BwY0ZgYu.js";import"./step-BU7VNdpq.js";import"./path-BBMZd4YL.js";import"./zoomAnimationRegistry-BnHfTbqA.js";import"./useAnimationId-DB0L03wD.js";import"./dataEntryStyles-U993qWWt.js";import"./ActivePoints-Y03UFPrP.js";import"./Dot-DkcVRHFF.js";import"./Symbols-BrPUXjhl.js";import"./symbol-CIUdBiAE.js";import"./activeStyles-J62vMZ_Z.js";import"./ErrorBarContext-D0ka25g1.js";import"./SetGraphicalItem-eJ-0L7eC.js";import"./useIsDotOffScreen-BsbrqgCu.js";import"./ActiveShapeUtils-DMOAQp0g.js";import"./useEffectiveDataKey-BQeHO61N.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:w,within:v}=__STORYBOOK_MODULE_TEST__,ye={title:"Examples/cartesian/ReferenceLine/ReferenceLineIfOverflow"},t={render:()=>e.createElement(a,{width:"100%",height:500},e.createElement(p,{data:s,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(h,{ifOverflow:"extendDomain",y:1700}))),play:async({canvasElement:n})=>{const{findByText:m}=v(n);w(await m("1800")).toBeInTheDocument()}},xe=["IfOverflow"];var r,o,i;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
}`,...(i=(o=t.parameters)==null?void 0:o.docs)==null?void 0:i.source}}};export{t as IfOverflow,xe as __namedExportsOrder,ye as default};
