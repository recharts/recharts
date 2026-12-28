import{R as e}from"./iframe-CUSbe4ub.js";import{R as a}from"./zIndexSlice-CmOK1ko4.js";import{C as p}from"./ComposedChart-jbsJAa57.js";import{p as s}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-CrWt-w08.js";import{X as f}from"./XAxis-DEcKYjCp.js";import{Y as l}from"./YAxis-0k1mqaAB.js";import{L as d}from"./Line-DEwTGCXf.js";import{R as h}from"./ReferenceLine-CVHCQ8yY.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CNeuKUJg.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-Cx3BSvZP.js";import"./index-D6pWpHmo.js";import"./index-2Ok4B1y0.js";import"./RechartsWrapper-Baj-kcT7.js";import"./axisSelectors-THeD19Vk.js";import"./viewport-EGRatTMn.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-Uo9hPPmG.js";import"./index-CYodIYeE.js";import"./renderedTicksSlice-D2_HoRCa.js";import"./index-DzguIo3E.js";import"./fillDefinitions-c94fQWpS.js";import"./CartesianChart-DtYXhfla.js";import"./chartDataContext-JTrCRj9k.js";import"./CategoricalChart-BQicrq7H.js";import"./getTicks-B8mudKBU.js";import"./Text-u32TAiX6.js";import"./ZIndexLayer-CsOstTOs.js";import"./CartesianAxis-CEj2rZTo.js";import"./tags-1ets24TJ.js";import"./Layer-i2wq7CbD.js";import"./Label-BYo66Wkp.js";import"./types-Dkq0YXSG.js";import"./zoomAnimationRegistry-CYFkgqBu.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./once-Cymp7K-m.js";import"./Curve-C-mXbnPL.js";import"./step-Dryr6jsZ.js";import"./path-BBMZd4YL.js";import"./useAnimationId-U0Eh2UHC.js";import"./dataEntryStyles-CH2Av9ck.js";import"./ActivePoints-pA97X0W1.js";import"./Dot-BEIqwK89.js";import"./Symbols-x3wmQgkY.js";import"./symbol-Dfs3s4iK.js";import"./activeStyles-CKBp_SfU.js";import"./ErrorBarContext-CdvvzSTr.js";import"./SetGraphicalItem-D_ehySEa.js";import"./useIsDotOffScreen-BsA6VaCc.js";import"./ActiveShapeUtils-okd4JAEZ.js";import"./useEffectiveDataKey-2rKIU0tz.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:w,within:v}=__STORYBOOK_MODULE_TEST__,xe={title:"Examples/cartesian/ReferenceLine/ReferenceLineIfOverflow"},t={render:()=>e.createElement(a,{width:"100%",height:500},e.createElement(p,{data:s,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(h,{ifOverflow:"extendDomain",y:1700}))),play:async({canvasElement:n})=>{const{findByText:m}=v(n);w(await m("1800")).toBeInTheDocument()}},ue=["IfOverflow"];var r,o,i;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
}`,...(i=(o=t.parameters)==null?void 0:o.docs)==null?void 0:i.source}}};export{t as IfOverflow,ue as __namedExportsOrder,xe as default};
