import{R as e}from"./iframe-BS2xPZAd.js";import{R as a}from"./zIndexSlice-1iJAenVc.js";import{C as p}from"./ComposedChart-BixBO5C9.js";import{p as s}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-raK2-0Id.js";import{X as f}from"./XAxis-DgfbMA2w.js";import{Y as l}from"./YAxis-D0gf0i6c.js";import{L as d}from"./Line-79Ee9xUe.js";import{R as h}from"./ReferenceLine-DBbDOR0I.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DdOMSJ0m.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-C2Vurz1g.js";import"./index-CQO33So0.js";import"./index-tHDsWRb5.js";import"./RechartsWrapper-B-1nyQOu.js";import"./axisSelectors-DVh4OuFv.js";import"./viewport-DsXZFJ4C.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-C0f96lGl.js";import"./index-DK_Q4Hw2.js";import"./renderedTicksSlice-U3ny0jsf.js";import"./index-DkdpiFMR.js";import"./fillDefinitions-C9sHCual.js";import"./CartesianChart-D1B5SC_g.js";import"./chartDataContext-Cu93LmI0.js";import"./CategoricalChart-DFSxJ1Dd.js";import"./getTicks-B-oyfCei.js";import"./Text-D60c4nHR.js";import"./ZIndexLayer-Bc9hRtBv.js";import"./CartesianAxis-jPu4gPbD.js";import"./tags-1ets24TJ.js";import"./Layer-cwwM15BN.js";import"./Label-UrFlOWr3.js";import"./types-1vaV77eC.js";import"./zoomAnimationRegistry-Bv-f4fJr.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./once-Cymp7K-m.js";import"./Curve-Dfm4uTFB.js";import"./step-DRyAJtYv.js";import"./path-BBMZd4YL.js";import"./useAnimationId-C4DTpbeN.js";import"./dataEntryStyles-DEC-l41q.js";import"./ActivePoints-C_0OMKQO.js";import"./Dot-DCGVKtLC.js";import"./Symbols-DpSkTYQH.js";import"./symbol-BsFfYA3y.js";import"./activeStyles-GDi7fFNA.js";import"./ErrorBarContext-DEY-esoP.js";import"./SetGraphicalItem-E6PJoDI6.js";import"./useIsDotOffScreen-B8aHeqLt.js";import"./ActiveShapeUtils-rkUyg4_w.js";import"./useEffectiveDataKey-C8TCUWBJ.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:w,within:v}=__STORYBOOK_MODULE_TEST__,xe={title:"Examples/cartesian/ReferenceLine/ReferenceLineIfOverflow"},t={render:()=>e.createElement(a,{width:"100%",height:500},e.createElement(p,{data:s,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(h,{ifOverflow:"extendDomain",y:1700}))),play:async({canvasElement:n})=>{const{findByText:m}=v(n);w(await m("1800")).toBeInTheDocument()}},ue=["IfOverflow"];var r,o,i;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
}`,...(i=(o=t.parameters)==null?void 0:o.docs)==null?void 0:i.source}}};export{t as IfOverflow,ue as __namedExportsOrder,xe as default};
