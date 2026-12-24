import{R as e}from"./iframe-CI4iyica.js";import{R as a}from"./zIndexSlice-qOJEUn39.js";import{C as p}from"./ComposedChart-DykZU-wq.js";import{p as s}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-DLEjtoKH.js";import{X as f}from"./XAxis-CINE8Eoi.js";import{Y as l}from"./YAxis-DjSBV_vL.js";import{L as d}from"./Line-CLXrvDvc.js";import{R as h}from"./ReferenceLine-CSd77waD.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-srhr2y0C.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-Dw5ZW75S.js";import"./index-C820_adH.js";import"./index-CIw3czyz.js";import"./RechartsWrapper-ZbS26mdM.js";import"./axisSelectors-ox5R-0yr.js";import"./polarAxisSelectors-DyMBQ1Fp.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-BC6qPvh3.js";import"./index-CFjfEa6Y.js";import"./renderedTicksSlice-AFoRVC8a.js";import"./index-D4PT38uQ.js";import"./fillDefinitions-UiuDyAT5.js";import"./CartesianChart-CKnCa6w0.js";import"./chartDataContext-Be4msZ70.js";import"./CategoricalChart-CbGDyGXO.js";import"./CartesianAxis-Bh1hB0_l.js";import"./tags-1ets24TJ.js";import"./Layer-BpvT4k6Z.js";import"./Text-D5Ex4cOd.js";import"./ZIndexLayer-Ci2K6qeh.js";import"./Label-Kyz10qCs.js";import"./types-u9rwuA6s.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./useIsDotOffScreen-Ca3JuMw8.js";import"./dataEntryStyles-JI_gDZ4k.js";import"./Curve-CNVcLTB2.js";import"./step-CpOVUhWH.js";import"./path-BBMZd4YL.js";import"./useAnimationId-BaecgGHD.js";import"./ActivePoints-Bwv6aRs2.js";import"./Dot-EksVgZSM.js";import"./Symbols-D5PZYmPK.js";import"./symbol-ChxBkbFk.js";import"./activeStyles-CC3G9KDp.js";import"./ErrorBarContext-CZMuZQdG.js";import"./SetGraphicalItem-BE88Rpeg.js";import"./ActiveShapeUtils-CvB4POn4.js";import"./useEffectiveDataKey-CAtjhEaj.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:w,within:v}=__STORYBOOK_MODULE_TEST__,we={title:"Examples/cartesian/ReferenceLine/ReferenceLineIfOverflow"},t={render:()=>e.createElement(a,{width:"100%",height:500},e.createElement(p,{data:s,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(h,{ifOverflow:"extendDomain",y:1700}))),play:async({canvasElement:i})=>{const{findByText:m}=v(i);w(await m("1800")).toBeInTheDocument()}},ve=["IfOverflow"];var r,o,n;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
