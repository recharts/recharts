import{R as e}from"./iframe-DEGog6Sy.js";import{R as a}from"./zIndexSlice-BZNesHFe.js";import{C as p}from"./ComposedChart-CRzQAw6w.js";import{p as s}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-3ech1fmC.js";import{X as f}from"./XAxis-DEEw2aip.js";import{Y as l}from"./YAxis-B_MoLsU1.js";import{L as d}from"./Line-CibqgY5f.js";import{R as h}from"./ReferenceLine-To8CXjlK.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-ChWqVELY.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-Be1J_UOq.js";import"./index-uphHZ_U5.js";import"./index-DuxwfOOd.js";import"./RechartsWrapper-DTYbUwup.js";import"./axisSelectors-DSP5KzFc.js";import"./polarAxisSelectors-BmGXggnm.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-BukAoiK1.js";import"./index-Czy1idlt.js";import"./renderedTicksSlice-MotRMQqI.js";import"./index-BAgYckhG.js";import"./fillDefinitions-Dt6wS0Y5.js";import"./CartesianChart-CWI-lp9e.js";import"./chartDataContext-Bzi1Edfp.js";import"./CategoricalChart-BO73n96D.js";import"./CartesianAxis-Bk862-gQ.js";import"./tags-1ets24TJ.js";import"./Layer-YZgL1PQ9.js";import"./Text-737nv4RA.js";import"./ZIndexLayer-8MyzGMBM.js";import"./Label-BfBjz84R.js";import"./types-Cd2ftf34.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getRadiusAndStrokeWidthFromDot-D0wK3f9z.js";import"./Curve-4aYIwpcs.js";import"./step-DFKql3Yj.js";import"./path-BBMZd4YL.js";import"./useAnimationId-DKBReZBE.js";import"./dataEntryStyles-C2F8TMIn.js";import"./ActivePoints-CW6ibmjQ.js";import"./Dot-DXFradZq.js";import"./activeStyles-BTR3bmBv.js";import"./Symbols-8seA2ZHm.js";import"./symbol-BRfCX2-e.js";import"./ErrorBarContext-DsO-BB9L.js";import"./SetGraphicalItem-5R4GfY1z.js";import"./ActiveShapeUtils-2Nk5vnOI.js";import"./useEffectiveDataKey-BTBWDJNP.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:w,within:v}=__STORYBOOK_MODULE_TEST__,we={title:"Examples/cartesian/ReferenceLine/ReferenceLineIfOverflow"},t={render:()=>e.createElement(a,{width:"100%",height:500},e.createElement(p,{data:s,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(h,{ifOverflow:"extendDomain",y:1700}))),play:async({canvasElement:i})=>{const{findByText:m}=v(i);w(await m("1800")).toBeInTheDocument()}},ve=["IfOverflow"];var r,o,n;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
