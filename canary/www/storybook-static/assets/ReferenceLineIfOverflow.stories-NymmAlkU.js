import{R as e}from"./iframe-BqLR4U_p.js";import{R as a}from"./zIndexSlice-C4CTaLXg.js";import{C as p}from"./ComposedChart-BkzFgYt7.js";import{p as s}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-DSp3Qdt_.js";import{X as f}from"./XAxis-DiG00HgZ.js";import{Y as l}from"./YAxis-CjDis4nW.js";import{L as d}from"./Line-Yjha-RXN.js";import{R as h}from"./ReferenceLine-D9gcxSn2.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BFJX902I.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-Bq63FkI7.js";import"./index-B26JWaXE.js";import"./index-UUzx3xSb.js";import"./RechartsWrapper-CaeK40gh.js";import"./axisSelectors-k-N9Zcph.js";import"./polarAxisSelectors-B9o8N87k.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-CIsSf-Hu.js";import"./index-BC075J-c.js";import"./renderedTicksSlice-BLkPvmB6.js";import"./index-5ip78uHL.js";import"./fillDefinitions-Dq1jfu72.js";import"./CartesianChart-wpXhVics.js";import"./chartDataContext-BqprnO6W.js";import"./CategoricalChart-BwHwH-9l.js";import"./CartesianAxis-s3dumznX.js";import"./tags-1ets24TJ.js";import"./Layer-CfAtA66u.js";import"./Text-Cm8AZvF6.js";import"./ZIndexLayer-9HLtqZsX.js";import"./Label-CKacyjmh.js";import"./types-BraAduyh.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getMaxDotSize-BWDe5XWM.js";import"./dataEntryStyles-DljlOK2K.js";import"./Curve-DfIbKj0Y.js";import"./step-owbv-bTR.js";import"./path-BBMZd4YL.js";import"./useAnimationId-Ck64vs8A.js";import"./ActivePoints-D4n48oi4.js";import"./Dot-Cb9MxhQY.js";import"./Symbols-CUefs_kn.js";import"./symbol-BBYjcViH.js";import"./activeStyles-BFsiLvkc.js";import"./ErrorBarContext-DBZ7_qOa.js";import"./SetGraphicalItem-DAww3anf.js";import"./ActiveShapeUtils-CKsqTuC1.js";import"./useEffectiveDataKey-CYvuGQTM.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:w,within:v}=__STORYBOOK_MODULE_TEST__,we={title:"Examples/cartesian/ReferenceLine/ReferenceLineIfOverflow"},t={render:()=>e.createElement(a,{width:"100%",height:500},e.createElement(p,{data:s,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(h,{ifOverflow:"extendDomain",y:1700}))),play:async({canvasElement:i})=>{const{findByText:m}=v(i);w(await m("1800")).toBeInTheDocument()}},ve=["IfOverflow"];var r,o,n;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
