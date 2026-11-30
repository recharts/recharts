import{r as f,R as e}from"./iframe-BteyQLLi.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-DCTgviED.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-KkKnL4AF.js";import{C as k}from"./ComposedChart-BQLPms4-.js";import{X as K}from"./XAxis-CcICTY-P.js";import{L as v}from"./Legend-D8UPWho7.js";import{B as a}from"./Bar-OXo9Ckjf.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CbVM120X.js";import"./get-CjriyByo.js";import"./Label-5uPbcXt-.js";import"./Text-iIQ8Wuz4.js";import"./ZIndexLayer-Bn2Wo9Nw.js";import"./index-NV8ISt1_.js";import"./index-CU3k8B4e.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-B3E7nJYn.js";import"./redux-toolkit.esm-BC0Iet69.js";import"./axisSelectors-tZD1Fyiq.js";import"./diverging-CnlF9MPc.js";import"./CartesianAxis-Bv-19Z8H.js";import"./Layer-DXDxu31H.js";import"./types-By-Hwpik.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-Ct3kA9Qg.js";import"./index-D9Ez1F5t.js";import"./index-BNQl_BkX.js";import"./isBuffer-AZzsDYE7.js";import"./RechartsWrapper-BCVUJ1Ld.js";import"./index-YGGrwK1E.js";import"./fillDefinitions-CIZnlsdk.js";import"./CartesianChart-DYNP8xwX.js";import"./chartDataContext-CSE6SNDv.js";import"./CategoricalChart-DfH_srEx.js";import"./Symbols-B46MYTU-.js";import"./symbol-jJ_GinOz.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-B7EsTKt1.js";import"./uniqBy-Cg9MyJi1.js";import"./iteratee-DPMDLG9T.js";import"./isArguments-yB-y1yaH.js";import"./dataEntryStyles-BLtxkzVI.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-CAcsY1gG.js";import"./useAnimationId-dPNz-GFJ.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CH6Io4qj.js";import"./tooltipContext-8HKBrVvN.js";import"./ErrorBarContext-BHAo7Qxr.js";import"./activeStyles-wYrn7Ry-.js";import"./SetGraphicalItem-FW-A9RqM.js";import"./getZIndexFromUnknown-Dfa9fpee.js";import"./useEffectiveDataKey-clWi7gnw.js";import"./omit-DoAIteuL.js";const Ye={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},He=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
