import{r as f,R as e}from"./iframe-BVdCKZku.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-C7kcKkvu.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-CO_nUGIK.js";import{C as k}from"./ComposedChart-Br3ZJgm_.js";import{X as K}from"./XAxis-BQYu94fT.js";import{L as v}from"./Legend-CEVGHS9P.js";import{B as a}from"./Bar-DN-DXI7j.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DfkkG09j.js";import"./get-cmkoey9f.js";import"./Label-8YutG7Ne.js";import"./Text-BiT9ta0t.js";import"./ZIndexLayer-BZxW5GlQ.js";import"./index-DYdmZDxk.js";import"./index-yKtNWIn0.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-BUFR-vLK.js";import"./redux-toolkit.esm-Bb6Ef8LR.js";import"./axisSelectors-Z4cUWYO0.js";import"./diverging-DqgpFQsL.js";import"./CartesianAxis-OccumB9-.js";import"./Layer-DHDG8iMv.js";import"./types-DuXLGCKG.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-DiBQlYUc.js";import"./index-Crdy0MWb.js";import"./index-DKIp_5IQ.js";import"./isBuffer-4us00J3R.js";import"./RechartsWrapper-BUovC0-P.js";import"./index-D_uLUPvZ.js";import"./fillDefinitions-Dx6wMrnC.js";import"./CartesianChart-DmCkMRy0.js";import"./chartDataContext-Bd8LXhAI.js";import"./CategoricalChart-BESKUr_9.js";import"./Symbols-B4DK3xWc.js";import"./symbol-DYkFeodC.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-B8eSWIhI.js";import"./uniqBy-WvJ8tWQK.js";import"./iteratee-Dz2VyGVo.js";import"./isArguments-D_mRQkS-.js";import"./dataEntryStyles-CSLewjLV.js";import"./Rectangle-C_o80Hd2.js";import"./useAnimationId-BpQP448V.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-BQSjjBpt.js";import"./tooltipContext-CfNtLOHK.js";import"./ErrorBarContext-C-stj6gC.js";import"./activeStyles-BRIpv1V1.js";import"./SetGraphicalItem-BnfWv_oH.js";import"./getZIndexFromUnknown-D5eOKg-q.js";import"./useEffectiveDataKey-CEZsmprs.js";import"./useZoomAwareAnimation-DF9RBbWp.js";import"./omit-1j4vg9DB.js";const Ye={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},He=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
