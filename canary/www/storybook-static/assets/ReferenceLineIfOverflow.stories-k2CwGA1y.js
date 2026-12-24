import{R as e}from"./iframe-DiYKDWsa.js";import{R as a}from"./zIndexSlice-CPNsF5uL.js";import{C as p}from"./ComposedChart-Iel4vY3b.js";import{p as s}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-BP5zCc1x.js";import{X as f}from"./XAxis-Bzu6Ttp6.js";import{Y as l}from"./YAxis-CWWnMgL9.js";import{L as d}from"./Line-DqsupVpS.js";import{R as h}from"./ReferenceLine-CohABd9m.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-D-bxjqET.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-B6_b5OLD.js";import"./index-DXLijPjX.js";import"./index-CrLpR6VL.js";import"./RechartsWrapper-Hxcm92As.js";import"./axisSelectors-CGH60tX3.js";import"./polarAxisSelectors-rJXIdn4O.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-Z74IntVz.js";import"./index-BiYQhqPj.js";import"./renderedTicksSlice-zyC3cLOb.js";import"./index-gSgK5ZEw.js";import"./fillDefinitions-B24oltNW.js";import"./CartesianChart-BXZCnTYp.js";import"./chartDataContext-CNhBvr5P.js";import"./CategoricalChart-HUaxEgfV.js";import"./CartesianAxis-D1oHYV-o.js";import"./tags-1ets24TJ.js";import"./Layer-BUoLrl7M.js";import"./Text-B5bZl3xM.js";import"./ZIndexLayer-D3gK84VN.js";import"./Label-Ba7k4_NQ.js";import"./types-BiZ7AU0l.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./useIsDotOffScreen-Dm9JVCIa.js";import"./dataEntryStyles-Dfar-6Qn.js";import"./Curve-Dz8vUehM.js";import"./step-BoIpFJzU.js";import"./path-BBMZd4YL.js";import"./useAnimationId-CwT-r0dI.js";import"./ActivePoints-BX4V5QfK.js";import"./Dot-C__6zPsY.js";import"./Symbols-DUe2krQt.js";import"./symbol-egHDLnx0.js";import"./activeStyles-CI1XEyuv.js";import"./ErrorBarContext-C33fL2Gb.js";import"./SetGraphicalItem-7wuEt-4n.js";import"./ActiveShapeUtils-BJYmbgSV.js";import"./useEffectiveDataKey-BRgcldWM.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:w,within:v}=__STORYBOOK_MODULE_TEST__,we={title:"Examples/cartesian/ReferenceLine/ReferenceLineIfOverflow"},t={render:()=>e.createElement(a,{width:"100%",height:500},e.createElement(p,{data:s,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(h,{ifOverflow:"extendDomain",y:1700}))),play:async({canvasElement:i})=>{const{findByText:m}=v(i);w(await m("1800")).toBeInTheDocument()}},ve=["IfOverflow"];var r,o,n;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
