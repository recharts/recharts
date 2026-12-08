import{r as f,R as e}from"./iframe-DGesmhLi.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-DyAEooqe.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-WuNjvjek.js";import{C as k}from"./ComposedChart-BPncvIAe.js";import{X as K}from"./XAxis-ks4DrKgB.js";import{L as v}from"./Legend-BjrjY_Y2.js";import{B as a}from"./Bar-DElIS_mb.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CEKtfOWH.js";import"./get-cmkoey9f.js";import"./Label-LoCymn4l.js";import"./Text-BT8urEin.js";import"./ZIndexLayer-DomeMTFM.js";import"./index-hY8pduU5.js";import"./index-CEMfRbsx.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-Dt-jj8ap.js";import"./redux-toolkit.esm-DhIt5nlR.js";import"./axisSelectors-CEpT93IM.js";import"./diverging-Bvmqcy9P.js";import"./CartesianAxis-CPAn6YxS.js";import"./Layer-CPYZrzD6.js";import"./types-jZYkQkaf.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-wvRQJYtr.js";import"./index-CwRH-X28.js";import"./index-CpWqBKqt.js";import"./RechartsWrapper-C0jc85JR.js";import"./index-DpNCySaW.js";import"./fillDefinitions-CE5IcQMI.js";import"./CartesianChart-Y_f8yENe.js";import"./chartDataContext-DOrZuxrk.js";import"./CategoricalChart-nY6bCqlS.js";import"./Symbols-B0oWqiWv.js";import"./symbol-CBox61pO.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-BZEtILgr.js";import"./uniqBy-BibiG6RX.js";import"./iteratee-BfokSBjM.js";import"./isArguments-CIy8WeK-.js";import"./dataEntryStyles-rTX-_Dkp.js";import"./Rectangle-QfoJ2x-z.js";import"./useAnimationId-DHsBjQAD.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-AFOwwj6S.js";import"./tooltipContext-D4Hf3cSY.js";import"./ErrorBarContext-B_oOI55X.js";import"./activeStyles-B6Nt-Y1f.js";import"./SetGraphicalItem-e65eUKz6.js";import"./getZIndexFromUnknown-CyM5ODJ1.js";import"./useEffectiveDataKey-B2XIFEPP.js";import"./useZoomAwareAnimation-CVroMSoJ.js";import"./omit-BjXrDxOf.js";const be={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},Ye=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
