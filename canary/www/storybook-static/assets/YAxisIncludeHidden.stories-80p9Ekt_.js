import{r as f,R as e}from"./iframe-CzBEbYhj.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-eJmbrg06.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-Bf3bXajj.js";import{C as k}from"./ComposedChart-FLZARPFk.js";import{X as K}from"./XAxis-BqnOV5Rw.js";import{L as v}from"./Legend-CGW8y7TV.js";import{B as a}from"./Bar-BwV1SQoK.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Bo0t7wWm.js";import"./get-cmkoey9f.js";import"./Label-Be2vFfQW.js";import"./Text-D-4YgFhn.js";import"./ZIndexLayer-yvl452b0.js";import"./index-D4Tw54oW.js";import"./index-TuTZFmRt.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-CB_oOTX-.js";import"./redux-toolkit.esm-PZpQY1KK.js";import"./axisSelectors-CdiUpbI0.js";import"./diverging-DakjNN4B.js";import"./CartesianAxis-CQuPKPO-.js";import"./Layer-bIqPQFBm.js";import"./types-Bs3UE4sH.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-BDGSNRca.js";import"./index-By-L_dUL.js";import"./index-0IIa88Vj.js";import"./RechartsWrapper-DBbqsWe5.js";import"./index-BMa8RP32.js";import"./fillDefinitions-Bz05taga.js";import"./CartesianChart-fNBdGPzw.js";import"./chartDataContext-DH-BeFvI.js";import"./CategoricalChart-DL195hTi.js";import"./Symbols-dof-vXoy.js";import"./symbol-Dr9m12Jp.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Ba3y0BIV.js";import"./uniqBy-D3c0qU_E.js";import"./iteratee-9wGqPuo8.js";import"./isArguments-B4od1vDN.js";import"./dataEntryStyles-BP3G2PHI.js";import"./Rectangle-B-NXUltK.js";import"./useAnimationId-BoCQ-5uY.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-BweuAsCT.js";import"./tooltipContext-BfKMfysO.js";import"./ErrorBarContext-CiD5pDFZ.js";import"./activeStyles-BzjAMXix.js";import"./SetGraphicalItem-CSEy3c6g.js";import"./getZIndexFromUnknown-BTEj6jly.js";import"./useEffectiveDataKey-C0ddQlJl.js";import"./useZoomAwareAnimation-DMEsvxre.js";import"./omit-M7TUAvL1.js";const be={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},Ye=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
