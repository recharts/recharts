import{R as e}from"./iframe-C0RgW427.js";import{R as m}from"./zIndexSlice-CDxFT96B.js";import{C as s}from"./ComposedChart-Cd7Gy0-5.js";import{p}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-D5Eu79Nm.js";import{X as f}from"./XAxis-HeWl-utb.js";import{Y as l}from"./YAxis-zVZFXc0c.js";import{R as d}from"./ReferenceDot-Ddzy9eFg.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Bm9EDPrF.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-CX7cMtzg.js";import"./index-J38JHZG4.js";import"./index-BEJrFt9k.js";import"./RechartsWrapper-_XGaZafQ.js";import"./axisSelectors-BPs_fBGM.js";import"./polarAxisSelectors-C8yAfnrv.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-CaHZ8VSp.js";import"./index-DtWG8i4l.js";import"./renderedTicksSlice-BP1heSxi.js";import"./index-9duckaeO.js";import"./fillDefinitions-DNI4gM3d.js";import"./CartesianChart-BSMK4rjf.js";import"./chartDataContext-GTrDyuVZ.js";import"./CategoricalChart-DRp3tvbW.js";import"./CartesianAxis-DODlcWXy.js";import"./tags-1ets24TJ.js";import"./Layer-CMaqN6uA.js";import"./Text-B9VEHgzO.js";import"./ZIndexLayer-GycduJBq.js";import"./Label-q7zZakHd.js";import"./types-2epqA8Gf.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Dot-4c3k0KJ5.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:h,within:w}=__STORYBOOK_MODULE_TEST__,$={title:"Examples/cartesian/Reference Dot/If Overflow"},t={render:()=>e.createElement(m,{width:"100%",height:500},e.createElement(s,{data:p,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{ifOverflow:"extendDomain",x:"Page E",y:1700,r:100}))),play:async({canvasElement:a})=>{const{findByText:i}=w(a);h(await i("1800")).toBeInTheDocument()}},ee=["IfOverflow"];var r,n,o;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
