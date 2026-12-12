import{R as e}from"./iframe-VuE8PTxv.js";import{R as a}from"./zIndexSlice-CcAx_CG2.js";import{C as p}from"./ComposedChart-DIeE3kpO.js";import{p as s}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-DlbksOPA.js";import{X as f}from"./XAxis-BjPArd9Z.js";import{Y as l}from"./YAxis-ClCtJiBx.js";import{L as d}from"./Line-CDpQuni6.js";import{R as h}from"./ReferenceLine-tvmofctT.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-B8MXme8e.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-DQ6Ih-fJ.js";import"./index-CZAhXS4y.js";import"./index-BU_4eY9o.js";import"./RechartsWrapper-D6l1ngMW.js";import"./axisSelectors-CfyGzjgE.js";import"./polarAxisSelectors-CWkE3Phc.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-BYO39o2F.js";import"./index-B1ztML1I.js";import"./renderedTicksSlice-DCvrPM6K.js";import"./index-CQ-DRfUd.js";import"./fillDefinitions-BqsD6cQx.js";import"./CartesianChart-CMUasS6m.js";import"./chartDataContext-53xseStf.js";import"./CategoricalChart-Dgiwh1FF.js";import"./CartesianAxis-T239jAvh.js";import"./tags-1ets24TJ.js";import"./Layer-CewIE0jt.js";import"./Text-BbBT9jXS.js";import"./ZIndexLayer-DF7KUTj6.js";import"./Label-CHRzII4X.js";import"./types-CPvQ9oYQ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getRadiusAndStrokeWidthFromDot-v6mtIxAa.js";import"./Curve-DHEcBeoB.js";import"./step-C187Epdu.js";import"./path-BBMZd4YL.js";import"./useAnimationId-92hFpGkc.js";import"./dataEntryStyles-BH9jFh2c.js";import"./ActivePoints-shYCu0rI.js";import"./Dot-B-5Q68Wh.js";import"./activeStyles-Bh0UHTrQ.js";import"./Symbols-BfWhd83n.js";import"./symbol-Da8oCdry.js";import"./ErrorBarContext-BMQf8ZfM.js";import"./SetGraphicalItem-7kUUHQQF.js";import"./ActiveShapeUtils-S8vzR-Ey.js";import"./useEffectiveDataKey-DBEZLmpn.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:w,within:v}=__STORYBOOK_MODULE_TEST__,we={title:"Examples/cartesian/ReferenceLine/ReferenceLineIfOverflow"},t={render:()=>e.createElement(a,{width:"100%",height:500},e.createElement(p,{data:s,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(h,{ifOverflow:"extendDomain",y:1700}))),play:async({canvasElement:i})=>{const{findByText:m}=v(i);w(await m("1800")).toBeInTheDocument()}},ve=["IfOverflow"];var r,o,n;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
