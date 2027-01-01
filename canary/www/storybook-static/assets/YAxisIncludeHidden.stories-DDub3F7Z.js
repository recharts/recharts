import{r as f,R as e}from"./iframe-CzRqf1VG.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-BTvRRjyM.js";import{p as n}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-dm2tYaTO.js";import{C as k}from"./ComposedChart-CezZMhSK.js";import{X as K}from"./XAxis-BqdG6Bkk.js";import{L as v}from"./Legend-Ce_yazq6.js";import{B as a}from"./Bar-Bvo6l4pL.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-D24ogZDc.js";import"./get-DkFe6FfX.js";import"./Label-JEg1r5ST.js";import"./Text-BO1E4dF1.js";import"./ZIndexLayer-DhLhucrU.js";import"./index-CATk9euX.js";import"./index-G97c_3XR.js";import"./PolarUtils-CTnnDHZv.js";import"./viewport-fiTXw5ds.js";import"./redux-toolkit.esm-CcU1rvlY.js";import"./zoomAnimationRegistry-Dbtlsz0S.js";import"./renderedTicksSlice-C0irHMiY.js";import"./index-BVWQRdM2.js";import"./index-CfbmfIQm.js";import"./axisSelectors-C-0n85Li.js";import"./diverging-Dlnc71xB.js";import"./CartesianAxis-BLSGureN.js";import"./tags-1ets24TJ.js";import"./Layer-D8nKJeCI.js";import"./types-BDhzc4gc.js";import"./getTicks-B8JcWAiP.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./RechartsWrapper-h-0P6gFS.js";import"./index-aa8QseeC.js";import"./fillDefinitions-BHTBhBkJ.js";import"./CartesianChart-DmifJm7b.js";import"./chartDataContext-BSYWW9RP.js";import"./CategoricalChart-1mDvBA9Y.js";import"./Symbols-MV7jYYQy.js";import"./symbol-DETzyOk2.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-8pdNPTLb.js";import"./Rectangle-4h1G0n0L.js";import"./useAnimationId-CCMTw3EL.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CV6ow5jK.js";import"./tooltipContext--_dlY-Mn.js";import"./ErrorBarContext-Cmq8WBOF.js";import"./activeRowSelectors-a-7qPVkC.js";import"./activeStyles-DI5P6US1.js";import"./SetGraphicalItem-diJxBfLt.js";import"./getZIndexFromUnknown-DWUa1NQH.js";import"./useEffectiveDataKey-DQ_1PJF9.js";import"./combineBarPosition-DQK8AzA4.js";const Le={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(n[0]),[o,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:n},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!o.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!o.includes("amt")}))))},args:A(d)},Re=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
}`,...(p=(m=t.parameters)==null?void 0:m.docs)==null?void 0:p.source}}};export{t as WithIncludeHidden,Re as __namedExportsOrder,Le as default};
