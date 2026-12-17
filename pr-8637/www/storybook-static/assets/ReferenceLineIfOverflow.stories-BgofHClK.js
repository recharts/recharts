import{R as e}from"./iframe-C_ZUne4V.js";import{R as a}from"./zIndexSlice-ByAxs1Yb.js";import{C as p}from"./ComposedChart-CEuTKruJ.js";import{p as s}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-DH_TlCG4.js";import{X as f}from"./XAxis-KYJyRJ9V.js";import{Y as l}from"./YAxis-COvp4J-4.js";import{L as d}from"./Line-U3avtz27.js";import{R as h}from"./ReferenceLine-mB2mCF7t.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BRFHphrT.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-DVtzO5Sm.js";import"./index-a0zwYhLC.js";import"./index--p-T6IM2.js";import"./RechartsWrapper-C7Q7BuWb.js";import"./axisSelectors-CNgyiH1g.js";import"./polarAxisSelectors-BRku_jks.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-CocGB4Zy.js";import"./index-COJ8zEZY.js";import"./renderedTicksSlice-BHG_3LuD.js";import"./index-CDhpWuVq.js";import"./fillDefinitions-qnoIK05q.js";import"./CartesianChart-D8Cu5wcr.js";import"./chartDataContext-BP29Nc8l.js";import"./CategoricalChart-XpZF_hg5.js";import"./CartesianAxis-dXL7UU3D.js";import"./tags-1ets24TJ.js";import"./Layer-qUe5c4Pw.js";import"./Text-DGJQ_Huo.js";import"./ZIndexLayer-BB9Eb-qs.js";import"./Label-DABxAoYM.js";import"./types-C8emQewL.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getMaxDotSize-l27KwiuR.js";import"./dataEntryStyles-JN573F-v.js";import"./Curve-GXhok_Ac.js";import"./step-D16a3x70.js";import"./path-BBMZd4YL.js";import"./useAnimationId-8B_SvI0K.js";import"./ActivePoints-BdKpsxMs.js";import"./Dot-BQPzYhWr.js";import"./Symbols-CtgLBLpj.js";import"./symbol-8THK6fzq.js";import"./activeStyles-9gEEK7mz.js";import"./ErrorBarContext-DsVssA69.js";import"./SetGraphicalItem-DMQfeoRH.js";import"./ActiveShapeUtils-C6Hg8XVC.js";import"./useEffectiveDataKey-BAw5iZDT.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:w,within:v}=__STORYBOOK_MODULE_TEST__,we={title:"Examples/cartesian/ReferenceLine/ReferenceLineIfOverflow"},t={render:()=>e.createElement(a,{width:"100%",height:500},e.createElement(p,{data:s,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(h,{ifOverflow:"extendDomain",y:1700}))),play:async({canvasElement:i})=>{const{findByText:m}=v(i);w(await m("1800")).toBeInTheDocument()}},ve=["IfOverflow"];var r,o,n;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
