import{R as e}from"./iframe-BKGJjFnC.js";import{R as a}from"./zIndexSlice-BiAifgCT.js";import{C as p}from"./ComposedChart-mfzYA23c.js";import{p as s}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-BQHzfBS-.js";import{X as f}from"./XAxis-Bn_ez5z0.js";import{Y as l}from"./YAxis-C0eZ9I1x.js";import{L as d}from"./Line-7670FIn1.js";import{R as h}from"./ReferenceLine-B9mPpx7j.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BKOrA6TO.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-B8_ZRrOU.js";import"./index-DTmK0uWN.js";import"./index-CMji2Oew.js";import"./RechartsWrapper-C4p7XybG.js";import"./axisSelectors-D4E5BNrB.js";import"./polarAxisSelectors-Db_niTfN.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-DUHiiU4S.js";import"./index-B1u2Jduj.js";import"./renderedTicksSlice-DzGtIJeK.js";import"./index-CmaQj0-2.js";import"./fillDefinitions-w3X5B2wL.js";import"./CartesianChart-D-Lj7L5n.js";import"./chartDataContext-eicXhT1b.js";import"./CategoricalChart-dqq0SJJ3.js";import"./CartesianAxis-D3uQ236U.js";import"./tags-1ets24TJ.js";import"./Layer-BDPZfIoX.js";import"./Text--IS52FDy.js";import"./ZIndexLayer-DCPOrcaw.js";import"./Label-CGWji9dC.js";import"./types-CwBHeChl.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getRadiusAndStrokeWidthFromDot-ByRrZBUb.js";import"./Curve-DwX0h7P3.js";import"./step-CapgKn69.js";import"./path-BBMZd4YL.js";import"./useAnimationId-COQFA1mP.js";import"./dataEntryStyles-DgzChN0y.js";import"./ActivePoints-D18-uaGj.js";import"./Dot-93zpbuSo.js";import"./activeStyles-WWAobHtA.js";import"./Symbols-Ckh_JpNO.js";import"./symbol-CX5-4cGS.js";import"./ErrorBarContext-BZ4w27Ep.js";import"./SetGraphicalItem-Bq-gJoYF.js";import"./ActiveShapeUtils-DoY7ODZj.js";import"./useEffectiveDataKey-n1mgwaTX.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:w,within:v}=__STORYBOOK_MODULE_TEST__,we={title:"Examples/cartesian/ReferenceLine/ReferenceLineIfOverflow"},t={render:()=>e.createElement(a,{width:"100%",height:500},e.createElement(p,{data:s,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(h,{ifOverflow:"extendDomain",y:1700}))),play:async({canvasElement:i})=>{const{findByText:m}=v(i);w(await m("1800")).toBeInTheDocument()}},ve=["IfOverflow"];var r,o,n;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
