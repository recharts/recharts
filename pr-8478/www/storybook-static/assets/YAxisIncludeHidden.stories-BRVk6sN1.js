import{r as f,R as e}from"./iframe-DKMGBKFl.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-BMnDLHpm.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-BlsZgMjd.js";import{C as k}from"./ComposedChart-OSPEAB8l.js";import{X as K}from"./XAxis-CbnGG0uC.js";import{L as v}from"./Legend-Ipcf1Xes.js";import{B as a}from"./Bar-BHix-N7e.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-7WGD5vlO.js";import"./get-cmkoey9f.js";import"./Label-DUyF6m7m.js";import"./Text-PGrFxuVK.js";import"./ZIndexLayer-Baet8OZ8.js";import"./index-ClYYZqn9.js";import"./index-Bl8xjZrp.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-CpJD2XBZ.js";import"./redux-toolkit.esm-vVkjFjVU.js";import"./axisSelectors-DgrAEGTT.js";import"./diverging-B6HtGRqq.js";import"./CartesianAxis-hIIWFBkG.js";import"./Layer-D1WZwaEv.js";import"./types-Ctzc-WQt.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-BQmA5qmF.js";import"./index-DQUAPoms.js";import"./index-B9D8XdW9.js";import"./isBuffer-4us00J3R.js";import"./RechartsWrapper-BTrG7XLY.js";import"./index-Cb6FffXQ.js";import"./fillDefinitions-CbZK-S98.js";import"./CartesianChart-CXzFcM0C.js";import"./chartDataContext-Bc53rWs8.js";import"./CategoricalChart-Bvwv-0Kj.js";import"./Symbols-Ds2djPhs.js";import"./symbol-CIQ-2CpU.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Dgh0DjIb.js";import"./uniqBy-D3mWUX17.js";import"./iteratee-BV3NV5cQ.js";import"./isArguments-D_mRQkS-.js";import"./dataEntryStyles-WNo3rvZC.js";import"./Rectangle-GO8PmSBd.js";import"./useAnimationId-1o6HbQyU.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DTY9OunA.js";import"./tooltipContext-BOVrvtBS.js";import"./ErrorBarContext-DuvEDzOG.js";import"./activeStyles-ChlP-lQM.js";import"./SetGraphicalItem-D9WLFsyE.js";import"./getZIndexFromUnknown-YZLXI-4u.js";import"./useEffectiveDataKey-CkEaZ-Lo.js";import"./useZoomAwareAnimation-CuOdJ8ww.js";import"./omit-FEyZAVmX.js";const Ye={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},He=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
