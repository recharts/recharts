import{R as e}from"./iframe-BMaSlBqH.js";import{R as a}from"./zIndexSlice-BdJPpV6C.js";import{C as p}from"./ComposedChart-CuwSUnc4.js";import{p as s}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-CHbX-l7O.js";import{X as f}from"./XAxis-DrV0iSUP.js";import{Y as l}from"./YAxis-Cv6spYNK.js";import{L as d}from"./Line-CXAhfEYz.js";import{R as h}from"./ReferenceLine-Cch9Yr9d.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Cvtg2fCr.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-gGxiL5QF.js";import"./index-CGLaPiLS.js";import"./index-BuFYIQOa.js";import"./RechartsWrapper-DZinUeEs.js";import"./axisSelectors-7glOAHh5.js";import"./polarAxisSelectors-DpMj2chk.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-k9EFS2Xn.js";import"./index-CRI1b6ef.js";import"./renderedTicksSlice-Fivsf8I7.js";import"./index-BV0zvuB0.js";import"./fillDefinitions-DuJjL5LP.js";import"./CartesianChart-DSByHnr1.js";import"./chartDataContext-BfSwShES.js";import"./CategoricalChart-CAwl6btJ.js";import"./CartesianAxis-EXg5IQ_s.js";import"./tags-1ets24TJ.js";import"./Layer-DPU6ij2L.js";import"./Text-BTdnCmSc.js";import"./ZIndexLayer-BUNvczRu.js";import"./Label-PRyCiySd.js";import"./types-BSkTEAQV.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./once-Cymp7K-m.js";import"./Curve-B-dDPssG.js";import"./step-DSstawU8.js";import"./path-BBMZd4YL.js";import"./zoomAnimationRegistry-1rAjWHZq.js";import"./useAnimationId-BNeCv6Sp.js";import"./dataEntryStyles-Ds7DtD-N.js";import"./ActivePoints-DVydBgTT.js";import"./Dot-CTJjDk8P.js";import"./Symbols-BtEKL0aV.js";import"./symbol-DxJVzLq_.js";import"./activeStyles-hAU8Qw_o.js";import"./ErrorBarContext-D9_P9ZX_.js";import"./SetGraphicalItem-CKRZG9fB.js";import"./useIsDotOffScreen-C-41E0pb.js";import"./ActiveShapeUtils-D4ArpX6b.js";import"./useEffectiveDataKey-DQ9vzGsM.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:w,within:v}=__STORYBOOK_MODULE_TEST__,ye={title:"Examples/cartesian/ReferenceLine/ReferenceLineIfOverflow"},t={render:()=>e.createElement(a,{width:"100%",height:500},e.createElement(p,{data:s,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(h,{ifOverflow:"extendDomain",y:1700}))),play:async({canvasElement:n})=>{const{findByText:m}=v(n);w(await m("1800")).toBeInTheDocument()}},xe=["IfOverflow"];var r,o,i;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
