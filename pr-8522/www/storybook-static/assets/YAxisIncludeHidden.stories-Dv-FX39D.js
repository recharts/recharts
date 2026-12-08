import{r as f,R as e}from"./iframe-DRuz_5S9.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-BSAQobIq.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-dPMxxS1t.js";import{C as k}from"./ComposedChart-BbSUf2Wa.js";import{X as K}from"./XAxis-gFCKt50V.js";import{L as v}from"./Legend-B-cVfygA.js";import{B as a}from"./Bar-DsVYIASA.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-xDAHL3jj.js";import"./get-DleaNqK5.js";import"./Label-kDaP_Pfl.js";import"./Text-C8yi2szj.js";import"./ZIndexLayer-Dt-YqAKY.js";import"./index-CxPkNwVz.js";import"./index-De1PvpIC.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-Bw8zJN1K.js";import"./redux-toolkit.esm-BkM-bOb2.js";import"./axisSelectors-Dt0NtEf0.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-CaZTr-Ro.js";import"./Layer-CYi9sFM7.js";import"./types-CajgEyaw.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-ChmoNzFm.js";import"./index-BOEHTcbr.js";import"./index-CDtxZTSZ.js";import"./RechartsWrapper-CvGkyvNe.js";import"./index-ctwz3gwJ.js";import"./fillDefinitions-CnuP0PEQ.js";import"./CartesianChart-D8N7E1XM.js";import"./chartDataContext-GsEvk2HS.js";import"./CategoricalChart-BlJx2F54.js";import"./Symbols-TGSzKlhH.js";import"./symbol-CNG2ND4P.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./dataEntryStyles-9h_1dXgi.js";import"./Rectangle-79MFZIfK.js";import"./useAnimationId-BeMjifZq.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-BLcCV2LG.js";import"./tooltipContext--OsYqAZs.js";import"./ErrorBarContext-Br-96Tu7.js";import"./activeStyles-H_14sjyL.js";import"./SetGraphicalItem-BRB9m572.js";import"./getZIndexFromUnknown-g6sHLZ_X.js";import"./useEffectiveDataKey-B7tFCXf_.js";import"./useZoomAwareAnimation-CWRrR48j.js";import"./omit-BeG8KeYo.js";import"./isArguments-5U7K2sjB.js";import"./toFinite-C8RTRdg6.js";const be={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},Ye=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
}`,...(p=(m=t.parameters)==null?void 0:m.docs)==null?void 0:p.source}}};export{t as WithIncludeHidden,Ye as __namedExportsOrder,be as default};
