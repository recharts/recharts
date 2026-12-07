import{r as f,R as e}from"./iframe-DhLkIINr.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-CfoZdO_m.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-CRW6kUDG.js";import{C as k}from"./ComposedChart-CWjKNkwz.js";import{X as K}from"./XAxis-Bhn70JOW.js";import{L as v}from"./Legend-kBMTTFrW.js";import{B as a}from"./Bar-CyAqNBDi.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CjZjtw0M.js";import"./get-cmkoey9f.js";import"./Label-C7mlgAOB.js";import"./Text-KIsFrPBE.js";import"./ZIndexLayer-BvkxdUWX.js";import"./index-BE7rigoo.js";import"./index-BkAlU_WQ.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-B1ukqLQV.js";import"./redux-toolkit.esm-EWBb2bDZ.js";import"./axisSelectors-DU5b2af2.js";import"./diverging-DwIlL0zZ.js";import"./CartesianAxis-Bh3d9Lh0.js";import"./Layer-D3pC06bl.js";import"./types-W_oE5NIh.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-BhMguaYi.js";import"./index-Cuwgaq-N.js";import"./index-CAYdN67n.js";import"./isBuffer-4us00J3R.js";import"./RechartsWrapper-zCb-Z1Mr.js";import"./index-D7D7vWUP.js";import"./fillDefinitions-BxXPVjVn.js";import"./CartesianChart-DXPM1F2A.js";import"./chartDataContext-BzBv3BD9.js";import"./CategoricalChart-CnkE9Cro.js";import"./Symbols-B678ksig.js";import"./symbol-BBIpG_kd.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-CydzcjuA.js";import"./uniqBy-D7UN6SaX.js";import"./iteratee-Byg5y730.js";import"./isArguments-D_mRQkS-.js";import"./dataEntryStyles-DqSCvqWn.js";import"./Rectangle-B5uIW9PX.js";import"./useAnimationId-DDNjxJC8.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CYVY1IMT.js";import"./tooltipContext-BOUPASjZ.js";import"./ErrorBarContext-BR-xoyXl.js";import"./activeStyles-BO4zexDH.js";import"./SetGraphicalItem-DlQk46ZF.js";import"./getZIndexFromUnknown-AzNIm1ej.js";import"./useEffectiveDataKey-DIblHjOn.js";import"./useZoomAwareAnimation-Ds8THU3B.js";import"./omit-CvBTvUpH.js";const Ye={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},He=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
