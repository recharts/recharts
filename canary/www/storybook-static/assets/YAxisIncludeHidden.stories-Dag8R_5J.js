import{r as f,R as e}from"./iframe-DDjgvGDu.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-CqdDP-Wx.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-l9tQQkZC.js";import{C as k}from"./ComposedChart-BxoVadgH.js";import{X as K}from"./XAxis-mR7v7pq5.js";import{L as v}from"./Legend-C6x16j0j.js";import{B as a}from"./Bar-DT-a6NCk.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DnIx90jR.js";import"./get-DkFe6FfX.js";import"./Label-BtSI0x-2.js";import"./Text-BgcXQfyD.js";import"./ZIndexLayer-D6-mgljF.js";import"./index-DXWmuA6-.js";import"./index-nqrilFkd.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-V1eX2Oo1.js";import"./redux-toolkit.esm-gB1Nwn4A.js";import"./axisSelectors-XcfsjEwO.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-2mOyMJXt.js";import"./tags-1ets24TJ.js";import"./Layer-COk-ZNrY.js";import"./types-F3FTJl7o.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-41aesmtz.js";import"./index-D0-t3_2G.js";import"./index-Ba9qZBGt.js";import"./RechartsWrapper-ludMHC1A.js";import"./index-zZiEoUxx.js";import"./fillDefinitions-oHiZM5Vd.js";import"./CartesianChart-V9InkQiq.js";import"./chartDataContext-DXLGOjjP.js";import"./CategoricalChart-C1A8ecHy.js";import"./Symbols-ByOjFBpq.js";import"./symbol-BIoNoTzn.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-CGcADouC.js";import"./Rectangle-CB941A8t.js";import"./useAnimationId-BbuQQNM0.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-Cls8V_Gi.js";import"./tooltipContext-BzZMGEGn.js";import"./ErrorBarContext-DN1XMOKJ.js";import"./activeStyles-4H7xa1xa.js";import"./SetGraphicalItem-CANbqAgc.js";import"./getZIndexFromUnknown-D1gFPhyz.js";import"./useEffectiveDataKey-Deu4X_-x.js";const xe={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},Ee=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
