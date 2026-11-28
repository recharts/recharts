import{r as f,R as e}from"./iframe-BdpCzGqu.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-B2Tkb1sD.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-DayV1G5v.js";import{C as k}from"./ComposedChart-CtuBguUR.js";import{X as K}from"./XAxis-NN7PdKOY.js";import{L as v}from"./Legend-2ep7GJhG.js";import{B as a}from"./Bar-kia-1hbj.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-D1p0wi-3.js";import"./get-CjriyByo.js";import"./Label-bYXYNfoE.js";import"./Text-D7WLjuUi.js";import"./ZIndexLayer-BkQKyrx2.js";import"./index-DQ4v35bN.js";import"./index-CqNZ9ldg.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-CtV-vhMj.js";import"./redux-toolkit.esm-C1ya2Wlg.js";import"./axisSelectors-D_X1DQPD.js";import"./diverging-BX1aDndF.js";import"./CartesianAxis-DhVkLf9p.js";import"./Layer-D0xDKWeu.js";import"./types-CE7IHah8.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-BLCcjwa_.js";import"./index-CE9lIKsR.js";import"./index-nNnnvDWz.js";import"./isBuffer-AZzsDYE7.js";import"./RechartsWrapper-DkGCsAhd.js";import"./index-C5JhnkJx.js";import"./fillDefinitions-BJyScwPN.js";import"./CartesianChart-DxXz6ODV.js";import"./chartDataContext-BTQoufxn.js";import"./CategoricalChart-CCmyjZdZ.js";import"./Symbols-CIwhmlGO.js";import"./symbol-BiuKElIR.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-DkGpDXEs.js";import"./uniqBy-CmP_KEXj.js";import"./iteratee-B7ur_06z.js";import"./isArguments-yB-y1yaH.js";import"./dataEntryStyles-Dqlrlsux.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-C_f2HfPE.js";import"./useAnimationId-DpnKdLqL.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-BKNAmvDg.js";import"./tooltipContext-OclCIKwx.js";import"./ErrorBarContext-XaPST0ve.js";import"./activeStyles-DZO2l5xV.js";import"./SetGraphicalItem-FxQgH1LC.js";import"./getZIndexFromUnknown-Cd9FEJXC.js";import"./useEffectiveDataKey-F0ltcMZE.js";import"./omit-BHMsNfUC.js";const Ye={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},He=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
