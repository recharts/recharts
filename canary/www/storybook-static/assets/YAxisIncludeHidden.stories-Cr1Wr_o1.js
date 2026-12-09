import{r as f,R as e}from"./iframe-DyHKNaMK.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-DQN5toKv.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-BlcmPhMi.js";import{C as k}from"./ComposedChart-C0OUV0CE.js";import{X as K}from"./XAxis-BNTOptrn.js";import{L as v}from"./Legend-Dqv0QSkZ.js";import{B as a}from"./Bar-BndVdosD.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-C4DL3ybz.js";import"./get-DleaNqK5.js";import"./Label-BAqIxeys.js";import"./Text-BEmQTkHG.js";import"./ZIndexLayer-DUlP2W9e.js";import"./index-1fhb19Rb.js";import"./index-CaLsCO79.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-CCOI8frb.js";import"./redux-toolkit.esm-BZX0tr8e.js";import"./axisSelectors-BhaTcKSs.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-CrsouhUm.js";import"./Layer-CRSFQson.js";import"./types-Hb2DYnXt.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-C_JI-UEZ.js";import"./index-BzAB-CPY.js";import"./index-DnYuFd0J.js";import"./tags-DEgQpUev.js";import"./RechartsWrapper-Bo5hHSF6.js";import"./index-20-QTE1-.js";import"./fillDefinitions-CCvaCytZ.js";import"./CartesianChart-DTDcxvoU.js";import"./chartDataContext-CI86d71_.js";import"./CategoricalChart-DEy-o97x.js";import"./Symbols-UNi2EuAI.js";import"./symbol-DTpHXndG.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./dataEntryStyles-CjAPjED6.js";import"./Rectangle-DvdpvoEa.js";import"./useAnimationId-CVSp02To.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DSuDYUj9.js";import"./tooltipContext-B7OQu7Rm.js";import"./ErrorBarContext-CVYvfAZl.js";import"./activeStyles-Oy7x7z-o.js";import"./SetGraphicalItem-oFD7cs0X.js";import"./getZIndexFromUnknown-BoLhMfaE.js";import"./useEffectiveDataKey-KManJDKP.js";import"./omit-BXso-U5m.js";import"./isArguments-DzvjNz4R.js";import"./toFinite-C8RTRdg6.js";const be={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},Ye=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
