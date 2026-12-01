import{r as f,R as e}from"./iframe-BANK8_VG.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-DPj4OCoc.js";import{p as n}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-BL0SIUUE.js";import{C as k}from"./ComposedChart-BZjD7uud.js";import{X as K}from"./XAxis-DGRapR7y.js";import{L as v}from"./Legend-BZKj6qCe.js";import{B as a}from"./Bar-BV9AWbie.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CSaM5RST.js";import"./get-CjriyByo.js";import"./Label-DBuQXTOa.js";import"./Text-gtNBju10.js";import"./ZIndexLayer-DFrzAyKZ.js";import"./index-BCpK-ST5.js";import"./index-BlmxtBPO.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-Gouo88zg.js";import"./redux-toolkit.esm-BPn_YTcJ.js";import"./axisSelectors-ClqYSklM.js";import"./diverging-NNrKGlGH.js";import"./CartesianAxis-CufkTY1s.js";import"./Layer-JwOGh63f.js";import"./types-DmdIKPBn.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-BpJT8-CD.js";import"./index-MuZ7UtNE.js";import"./index-f3nQZEHo.js";import"./isBuffer-AZzsDYE7.js";import"./RechartsWrapper-TzUeiNjP.js";import"./index-XGz9L9Td.js";import"./fillDefinitions-DivtCVOF.js";import"./CartesianChart-DySQJodI.js";import"./chartDataContext-ouIGtyQJ.js";import"./CategoricalChart-BiO8mAgu.js";import"./Symbols-Dt0DsGqb.js";import"./symbol-CioYL77S.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-DOid3lrR.js";import"./uniqBy-DBAuRDWy.js";import"./iteratee-BryMdsRr.js";import"./isArguments-yB-y1yaH.js";import"./dataEntryStyles-q4AYdUlo.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-DrLoFEpG.js";import"./useAnimationId-BRP8Jpjz.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-hJjfS1Cd.js";import"./tooltipContext-BzgaCZnq.js";import"./ErrorBarContext-CGCWNw4E.js";import"./activeStyles-C5gIEGSy.js";import"./SetGraphicalItem-mXfcFmfW.js";import"./getZIndexFromUnknown-CQkVOrjS.js";import"./useEffectiveDataKey-sXZr6kVB.js";import"./useZoomAwareAnimation-Dto1JkmS.js";import"./omit-Wdh8Bu_s.js";const He={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(n[0]),[o,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:n},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!o.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!o.includes("amt")}))))},args:A(d)},Le=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
}`,...(p=(m=t.parameters)==null?void 0:m.docs)==null?void 0:p.source}}};export{t as WithIncludeHidden,Le as __namedExportsOrder,He as default};
