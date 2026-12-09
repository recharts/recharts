import{R as e}from"./iframe-BaWePghn.js";import{R as a}from"./zIndexSlice-CfRO-S9Y.js";import{C as p}from"./ComposedChart-DqrMJo_s.js";import{p as s}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-BYiJ6qbD.js";import{X as f}from"./XAxis-BdfL48BE.js";import{Y as l}from"./YAxis-BZteSVhp.js";import{L as d}from"./Line-nNJ3tcP6.js";import{R as h}from"./ReferenceLine-BZC7PC-X.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Bl-xNlGV.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-D5g7anCQ.js";import"./index-CjdXJ58J.js";import"./index-C71hoTzR.js";import"./RechartsWrapper-DbEoIF6y.js";import"./axisSelectors-C4uEQ9w-.js";import"./polarAxisSelectors-D_klA-zj.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-XKtSshUy.js";import"./index-BLVCO4mk.js";import"./renderedTicksSlice-1xkMIEYJ.js";import"./index-B_K9MOrh.js";import"./fillDefinitions-DDK0n2TX.js";import"./CartesianChart-D5l2_28b.js";import"./chartDataContext-CQc3HbD0.js";import"./CategoricalChart-eBc3r1cd.js";import"./CartesianAxis-D8us7K50.js";import"./tags-1ets24TJ.js";import"./Layer-Do24uaVI.js";import"./Text-DXqqgCui.js";import"./ZIndexLayer-BQ3fltsE.js";import"./Label-DkpCiO6i.js";import"./types-CIqa_FxH.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getRadiusAndStrokeWidthFromDot-pHJWk54p.js";import"./Curve-4SUb7nw4.js";import"./step-BJ7kuN8L.js";import"./path-BBMZd4YL.js";import"./useAnimationId-DdX0TqDq.js";import"./dataEntryStyles-CF0PTCEp.js";import"./ActivePoints-B6_nm5F1.js";import"./Dot-BBss6VWu.js";import"./activeStyles-CZToLsx4.js";import"./Symbols-Mbb_aacj.js";import"./symbol-6Ae1__d4.js";import"./ErrorBarContext-BCb_c76K.js";import"./SetGraphicalItem-DND1--Nu.js";import"./ActiveShapeUtils-BezdXoKb.js";import"./useEffectiveDataKey-C-mfynx5.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:w,within:v}=__STORYBOOK_MODULE_TEST__,we={title:"Examples/cartesian/ReferenceLine/ReferenceLineIfOverflow"},t={render:()=>e.createElement(a,{width:"100%",height:500},e.createElement(p,{data:s,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(h,{ifOverflow:"extendDomain",y:1700}))),play:async({canvasElement:i})=>{const{findByText:m}=v(i);w(await m("1800")).toBeInTheDocument()}},ve=["IfOverflow"];var r,o,n;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
