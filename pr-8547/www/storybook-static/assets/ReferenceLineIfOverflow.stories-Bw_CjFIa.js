import{R as e}from"./iframe-y00kDQhc.js";import{R as a}from"./zIndexSlice-CYA5x0sN.js";import{C as p}from"./ComposedChart-DUtywZVX.js";import{p as s}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-Dz3B9neJ.js";import{X as f}from"./XAxis-BlBjDP4u.js";import{Y as l}from"./YAxis-Dd7PaRN1.js";import{L as d}from"./Line-4eIOU1do.js";import{R as h}from"./ReferenceLine-DN7yyNR0.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BjlQy1XI.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-7MKrN8JG.js";import"./index-CLJnXVk0.js";import"./index-44KXQ37c.js";import"./RechartsWrapper-emBI0-Ho.js";import"./axisSelectors-CEiXX9nu.js";import"./polarAxisSelectors-C0S7ag_k.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-BMr-C4v6.js";import"./index-ksvaMRaO.js";import"./renderedTicksSlice-B4cWE4qW.js";import"./index-DUjLas4X.js";import"./fillDefinitions-DluJmX4f.js";import"./CartesianChart-BKY6vf8H.js";import"./chartDataContext-BpAWZtnS.js";import"./CategoricalChart-D5dWf_YO.js";import"./CartesianAxis-BfP3UKap.js";import"./tags-1ets24TJ.js";import"./Layer-KRqANZIK.js";import"./Text-CU0s-e6O.js";import"./ZIndexLayer-45X_ac1L.js";import"./Label-DLYkiHrj.js";import"./types-CWvpweis.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getRadiusAndStrokeWidthFromDot-DBXEPOlx.js";import"./Curve-CKFn2Kn0.js";import"./step-CPt-HbKO.js";import"./path-BBMZd4YL.js";import"./useAnimationId-dDnujlMZ.js";import"./dataEntryStyles-BHj8Ufr4.js";import"./ActivePoints-DSdBl7v4.js";import"./Dot-MaCthq5y.js";import"./activeStyles-B2jrwwxL.js";import"./Symbols-Dh6XFvSU.js";import"./symbol-i7A_snH9.js";import"./ErrorBarContext-LmfEA4gQ.js";import"./SetGraphicalItem-BZ2_5tTY.js";import"./ActiveShapeUtils-BjV6Dc4G.js";import"./useEffectiveDataKey-CeNj2Cs_.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:w,within:v}=__STORYBOOK_MODULE_TEST__,we={title:"Examples/cartesian/ReferenceLine/ReferenceLineIfOverflow"},t={render:()=>e.createElement(a,{width:"100%",height:500},e.createElement(p,{data:s,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(h,{ifOverflow:"extendDomain",y:1700}))),play:async({canvasElement:i})=>{const{findByText:m}=v(i);w(await m("1800")).toBeInTheDocument()}},ve=["IfOverflow"];var r,o,n;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
