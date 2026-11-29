import{r as f,R as e}from"./iframe-CO3UCSAc.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-Oxe6mgJu.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-d6pTsHzp.js";import{C as k}from"./ComposedChart-Hyz0udBU.js";import{X as K}from"./XAxis-DXZMGDyx.js";import{L as v}from"./Legend-COgU7f23.js";import{B as a}from"./Bar-miyQI4_f.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CM3ZDzuK.js";import"./get-CjriyByo.js";import"./Label-BAdXAjJe.js";import"./Text-C-CTzMyY.js";import"./ZIndexLayer-B-kJykiW.js";import"./index-BEKGBnKF.js";import"./index-DuNkki4X.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-BZzT8Pvg.js";import"./redux-toolkit.esm-C-Puf2OE.js";import"./axisSelectors-CuuzA6sc.js";import"./diverging-wtMlVfUj.js";import"./CartesianAxis-RDrxPGgg.js";import"./Layer-BBXpV0x3.js";import"./types-hONSiQOL.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-Br1wHPHE.js";import"./index-BfD2oU_C.js";import"./index-D4QkNt6n.js";import"./isBuffer-AZzsDYE7.js";import"./RechartsWrapper-CE8GNbIV.js";import"./index-Da_L_DUA.js";import"./fillDefinitions-X7wLCVrW.js";import"./CartesianChart-BpLXo0Nw.js";import"./chartDataContext-Be6nBYjg.js";import"./CategoricalChart-y-juOPtK.js";import"./Symbols-BBdcxskV.js";import"./symbol-BGF8vDse.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-BUtWuqlG.js";import"./uniqBy-D56pMTX8.js";import"./iteratee-DEinXVXM.js";import"./isArguments-yB-y1yaH.js";import"./dataEntryStyles-BjzduAmI.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-D0oMNXo4.js";import"./useAnimationId-B-UBeroE.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CEPZ9GUj.js";import"./tooltipContext-DKDiiD2J.js";import"./ErrorBarContext-Dggu6d8P.js";import"./activeStyles-BJlQaeO2.js";import"./SetGraphicalItem-DUS8Q7p8.js";import"./getZIndexFromUnknown-nIERQ4IU.js";import"./useEffectiveDataKey-ClEGG6tV.js";import"./omit-C6rarQju.js";const Ye={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},He=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
}`,...(p=(m=t.parameters)==null?void 0:m.docs)==null?void 0:p.source}}};export{t as WithIncludeHidden,He as __namedExportsOrder,Ye as default};
