import{r as f,R as e}from"./iframe-4zf67emj.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-DdJVXvXR.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-CmnnOi26.js";import{C as k}from"./ComposedChart-CqFDIZGa.js";import{X as K}from"./XAxis-P14lHDjg.js";import{L as v}from"./Legend-Cg4CbgbO.js";import{B as a}from"./Bar-DUPDaxvQ.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CihUTLhq.js";import"./get-DkFe6FfX.js";import"./Label-CZvAgb7-.js";import"./Text-BT0ZFNGA.js";import"./ZIndexLayer-DdbU7yhm.js";import"./index-BAEVwyXN.js";import"./index-PxkqdKd3.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-BTopoysG.js";import"./redux-toolkit.esm-DZyS0Lr6.js";import"./axisSelectors-_Vyk1mmq.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-C2NzBTI_.js";import"./tags-1ets24TJ.js";import"./Layer-Bdq-vJFd.js";import"./types-DeALNHLN.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-67Voeft4.js";import"./index-CuWI-LPT.js";import"./index-_cYtadyh.js";import"./RechartsWrapper-Dlp0hNs7.js";import"./index-BA_V5-FP.js";import"./fillDefinitions-B1fP5j6n.js";import"./CartesianChart-BOKfX9HA.js";import"./chartDataContext-Cw639oKW.js";import"./CategoricalChart-DtKeds1M.js";import"./Symbols-CV-PDJU9.js";import"./symbol-CkIbqGTB.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-sjWgDQU3.js";import"./Rectangle-BTvEguaH.js";import"./useAnimationId-DSlwhIlk.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-C3MK-2tG.js";import"./tooltipContext-DMnSuHKc.js";import"./ErrorBarContext-B-R0yttX.js";import"./activeStyles-CnGsf2vd.js";import"./SetGraphicalItem-BQTJysrc.js";import"./getZIndexFromUnknown-CrXy-klf.js";import"./useEffectiveDataKey-D3QgqKrQ.js";const xe={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},Ee=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
