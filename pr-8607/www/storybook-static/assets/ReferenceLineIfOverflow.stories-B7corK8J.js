import{R as e}from"./iframe-QX-bQRsU.js";import{R as a}from"./zIndexSlice-DEGv2dDo.js";import{C as p}from"./ComposedChart-DFniAMXk.js";import{p as s}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-CNvj8Bq7.js";import{X as f}from"./XAxis-CqzKjEa9.js";import{Y as l}from"./YAxis-CRFN8kf0.js";import{L as d}from"./Line-3meFECOO.js";import{R as h}from"./ReferenceLine-NTOgO6QA.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-uHapTr83.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-CHCSlcbQ.js";import"./index-DsljJ1a8.js";import"./index-CHJp3GS-.js";import"./RechartsWrapper-BxThTVOI.js";import"./axisSelectors-CwCpZfMO.js";import"./polarAxisSelectors-nw-DU_r8.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-XYgcbepz.js";import"./index-BlDslW80.js";import"./renderedTicksSlice-BgUDZIn1.js";import"./index-Cni-jCcN.js";import"./fillDefinitions-DB49e9J3.js";import"./CartesianChart-DYrwJXPl.js";import"./chartDataContext-GGEwBszj.js";import"./CategoricalChart-9il-ZWIq.js";import"./CartesianAxis-C1ydxxop.js";import"./tags-1ets24TJ.js";import"./Layer-PG0n9F4U.js";import"./Text-3yCeb6WP.js";import"./ZIndexLayer-BLROuyEU.js";import"./Label-6akp9AwF.js";import"./types-B4tkb_c1.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getMaxDotSize-B4pJYeks.js";import"./dataEntryStyles-CkLM9C4Q.js";import"./Curve-PtRZAwqi.js";import"./step-BfYUg_Ub.js";import"./path-BBMZd4YL.js";import"./useAnimationId-D9GnBv9l.js";import"./ActivePoints-ptprUIK7.js";import"./Dot-BhsrTl53.js";import"./Symbols-Bt0W_aga.js";import"./symbol-CDa_0UUA.js";import"./activeStyles-CLOKCw78.js";import"./ErrorBarContext-CZIKqM99.js";import"./SetGraphicalItem-CXoqBTFe.js";import"./ActiveShapeUtils-CDIa3G6s.js";import"./useEffectiveDataKey-CVP1cgNe.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:w,within:v}=__STORYBOOK_MODULE_TEST__,we={title:"Examples/cartesian/ReferenceLine/ReferenceLineIfOverflow"},t={render:()=>e.createElement(a,{width:"100%",height:500},e.createElement(p,{data:s,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(h,{ifOverflow:"extendDomain",y:1700}))),play:async({canvasElement:i})=>{const{findByText:m}=v(i);w(await m("1800")).toBeInTheDocument()}},ve=["IfOverflow"];var r,o,n;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
