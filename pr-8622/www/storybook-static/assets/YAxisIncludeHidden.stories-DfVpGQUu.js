import{r as f,R as e}from"./iframe-C045b97_.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-0rWQzQ9_.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-CUGTgTRL.js";import{C as k}from"./ComposedChart-r4Mk1O-U.js";import{X as K}from"./XAxis-CTG_vPGs.js";import{L as v}from"./Legend-Cm8PdB6J.js";import{B as a}from"./Bar-Djsi5FMT.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-C2Cw5hPn.js";import"./get-DkFe6FfX.js";import"./Label-Bki_M3De.js";import"./Text-DScYN5Jc.js";import"./ZIndexLayer-DBn4yI0J.js";import"./index-Co97z7da.js";import"./index-BLdZTOCx.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-Cih1s9j3.js";import"./redux-toolkit.esm-BAf6EHAk.js";import"./axisSelectors-B1vzaFTB.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-BwACzoht.js";import"./tags-1ets24TJ.js";import"./Layer-Dhd6qB_4.js";import"./types-vgBtEILQ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-DFxxuamw.js";import"./index-CB3dQIh5.js";import"./index-BEa3bH68.js";import"./RechartsWrapper-BRblSMFy.js";import"./index-CgzoDGXe.js";import"./fillDefinitions-D4D1ctI8.js";import"./CartesianChart-D06Ksf-z.js";import"./chartDataContext-C_48pjhs.js";import"./CategoricalChart-DvdJLOEG.js";import"./Symbols-DlWu-Eq9.js";import"./symbol-EE7LIu8N.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-D8gmWJAH.js";import"./Rectangle-C1k1wRqr.js";import"./useAnimationId-D26d14i4.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DStI7q4C.js";import"./tooltipContext-wz4Hkqfl.js";import"./ErrorBarContext-j4ZXD7UD.js";import"./activeStyles-fEbFyB0x.js";import"./SetGraphicalItem-CM7EV7p8.js";import"./getZIndexFromUnknown-GlEYRABC.js";import"./useEffectiveDataKey-Cr_1usDh.js";const xe={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},Ee=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
  render: () => {
    const allKeys = Object.keys(pageData[0]);
    const [activeKeys, setActiveKeys] = useState(allKeys);

    /*
     * Toggles displayed bars when clicking on a legend item
     */
    const handleLegendClick: ComponentProps<typeof Legend>['onClick'] = (e: any) => {
      const key: string = e.dataKey;
      setActiveKeys(prev => prev.includes(key) ? prev.filter(k => k !== key) : [...prev, key]);
    };
    return <>
        <h4>
          Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if
          \`includeHidden\`
        </h4>
        <ResponsiveContainer width="100%" height={500}>
          <ComposedChart data={pageData}>
            <XAxis dataKey="name" scale="band" />
            <YAxis includeHidden />
            <Legend onClick={handleLegendClick} />
            <Bar dataKey="pv" fill="blue" hide={!activeKeys.includes('pv')} />
            <Bar dataKey="amt" fill="green" hide={!activeKeys.includes('amt')} />
          </ComposedChart>
        </ResponsiveContainer>
      </>;
  },
  args: getStoryArgsFromArgsTypesObject(YAxisArgs)
}`,...(p=(m=t.parameters)==null?void 0:m.docs)==null?void 0:p.source}}};export{t as WithIncludeHidden,Ee as __namedExportsOrder,xe as default};
