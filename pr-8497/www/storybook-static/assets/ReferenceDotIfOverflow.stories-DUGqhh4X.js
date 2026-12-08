import{R as e}from"./iframe-CKMJOeJV.js";import{R as m}from"./zIndexSlice-BowowWZQ.js";import{C as s}from"./ComposedChart-C7dUHYeV.js";import{p}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-BxNwiexL.js";import{X as f}from"./XAxis-DNNvyAeu.js";import{Y as l}from"./YAxis-CRj7Y09B.js";import{R as d}from"./ReferenceDot-Dk-_ObSz.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Cu5dNeQg.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-CRsnA5u2.js";import"./index-Ch2-qKbM.js";import"./index-CfHqqt8-.js";import"./RechartsWrapper-S6QvhnWJ.js";import"./axisSelectors-DVcHIbCr.js";import"./polarAxisSelectors-Diz4bXtK.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-W9YKZG52.js";import"./index-4JoHcLgc.js";import"./index-QUMGj96c.js";import"./renderedTicksSlice-8gNpRCZx.js";import"./index-CQ4de5om.js";import"./fillDefinitions-tNIqIIiM.js";import"./CartesianChart-B8lz9SED.js";import"./chartDataContext-unc28mDj.js";import"./CategoricalChart-Dg2KcAPX.js";import"./CartesianAxis-BnyZat7z.js";import"./Layer-4zao4VCJ.js";import"./Text-DqFQfrj8.js";import"./ZIndexLayer-BM_MvMEU.js";import"./Label-CLCn3YXH.js";import"./types-Bv-2UJcW.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Dot-DRo6mmMO.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:h,within:w}=__STORYBOOK_MODULE_TEST__,Z={title:"Examples/cartesian/Reference Dot/If Overflow"},t={render:()=>e.createElement(m,{width:"100%",height:500},e.createElement(s,{data:p,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{ifOverflow:"extendDomain",x:"Page E",y:1700,r:100}))),play:async({canvasElement:a})=>{const{findByText:i}=w(a);h(await i("1800")).toBeInTheDocument()}},$=["IfOverflow"];var r,n,o;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
          <ReferenceDot ifOverflow="extendDomain" x="Page E" y={1700} r={100} />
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
     * assert that when ifOverflow="extendDomain" 1900 becomes the new domain y-max.
     * this test will fail when the user changes the ifOverflow arg, but it will give us confidence
     * that 'extendDomain' behavior remains the same.
     */
    expect(await findByText('1800')).toBeInTheDocument();
  }
}`,...(o=(n=t.parameters)==null?void 0:n.docs)==null?void 0:o.source}}};export{t as IfOverflow,$ as __namedExportsOrder,Z as default};
