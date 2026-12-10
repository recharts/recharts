import{R as e}from"./iframe-DfbO148v.js";import{R as a}from"./zIndexSlice-Be8bztv6.js";import{C as p}from"./ComposedChart-qKcpe_nX.js";import{p as s}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-B4q8hUUH.js";import{X as f}from"./XAxis-BGS0Ca2Y.js";import{Y as l}from"./YAxis-FnSKNyz2.js";import{L as d}from"./Line--tjzUAEq.js";import{R as h}from"./ReferenceLine-CcIVcDQb.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-xrRSvNv1.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-CsQ8XBsT.js";import"./index-Di8UUcoH.js";import"./index-CWji_-e3.js";import"./RechartsWrapper-Dms_V5xQ.js";import"./axisSelectors-5-MbwJRB.js";import"./polarAxisSelectors-sjsRmpZN.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-DnK9eoTi.js";import"./index-CbxK10Jv.js";import"./renderedTicksSlice-De6RELiH.js";import"./index-C0FYOYbw.js";import"./fillDefinitions-DobFKkX8.js";import"./CartesianChart-CObfmCtS.js";import"./chartDataContext-DUOx4IXX.js";import"./CategoricalChart-PLgljICc.js";import"./CartesianAxis-E0fusCD6.js";import"./tags-1ets24TJ.js";import"./Layer-BgBWu4R5.js";import"./Text-Dv5xaDFT.js";import"./ZIndexLayer-hxKWzcw1.js";import"./Label-iwTK87Oa.js";import"./types-CPgAojsE.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getRadiusAndStrokeWidthFromDot-EQsxKKW-.js";import"./Curve-BA3dSXfO.js";import"./step-BMikMe-l.js";import"./path-BBMZd4YL.js";import"./useAnimationId-DiylEWMe.js";import"./dataEntryStyles-BoorSRio.js";import"./ActivePoints-B0IGUsi4.js";import"./Dot-DcXloCNl.js";import"./activeStyles-jSuhu9Ax.js";import"./Symbols-BV_oYieA.js";import"./symbol-CH3sH93J.js";import"./ErrorBarContext-Bwj9cmHb.js";import"./SetGraphicalItem-BTSp1Y3M.js";import"./ActiveShapeUtils-DCiSqHHc.js";import"./useEffectiveDataKey-C_-xsegT.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:w,within:v}=__STORYBOOK_MODULE_TEST__,we={title:"Examples/cartesian/ReferenceLine/ReferenceLineIfOverflow"},t={render:()=>e.createElement(a,{width:"100%",height:500},e.createElement(p,{data:s,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(h,{ifOverflow:"extendDomain",y:1700}))),play:async({canvasElement:i})=>{const{findByText:m}=v(i);w(await m("1800")).toBeInTheDocument()}},ve=["IfOverflow"];var r,o,n;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
