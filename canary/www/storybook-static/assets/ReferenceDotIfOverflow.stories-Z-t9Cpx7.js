import{R as e}from"./iframe-DgYM2KQX.js";import{R as m}from"./zIndexSlice-Bjjiaa_a.js";import{C as s}from"./ComposedChart-B4cvsVn6.js";import{p}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-C3jaMd9y.js";import{X as f}from"./XAxis-C7HtWzBz.js";import{Y as l}from"./YAxis-BVHk4WLc.js";import{R as d}from"./ReferenceDot-DeUjou0v.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-GHJIaQe1.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-BmJbBYvn.js";import"./index-JRvaTR9M.js";import"./index-yM5LFt0C.js";import"./RechartsWrapper-CyoTGpVo.js";import"./axisSelectors-DZxAFpdl.js";import"./polarAxisSelectors-COsv2M-o.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-CjpKwtgP.js";import"./index-DcAsfbMH.js";import"./renderedTicksSlice-D_ZLAqqK.js";import"./index-CIjwSYkz.js";import"./fillDefinitions-BJlM0FNl.js";import"./CartesianChart-BtwyPbQ3.js";import"./chartDataContext-C2GH7kcv.js";import"./CategoricalChart-COAZRC1O.js";import"./CartesianAxis-QYOsP2aY.js";import"./tags-1ets24TJ.js";import"./Layer-V61gCekb.js";import"./Text-BTXJbaZm.js";import"./ZIndexLayer-NOZwYfUG.js";import"./Label-BxMT_5yV.js";import"./types-BNfxE57L.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Dot-l6JulYQd.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:h,within:w}=__STORYBOOK_MODULE_TEST__,$={title:"Examples/cartesian/Reference Dot/If Overflow"},t={render:()=>e.createElement(m,{width:"100%",height:500},e.createElement(s,{data:p,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{ifOverflow:"extendDomain",x:"Page E",y:1700,r:100}))),play:async({canvasElement:a})=>{const{findByText:i}=w(a);h(await i("1800")).toBeInTheDocument()}},ee=["IfOverflow"];var r,n,o;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
}`,...(o=(n=t.parameters)==null?void 0:n.docs)==null?void 0:o.source}}};export{t as IfOverflow,ee as __namedExportsOrder,$ as default};
