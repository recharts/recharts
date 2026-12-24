import{r as f,R as e}from"./iframe-CWjVr7l_.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-ByV81AyM.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-LUCFNnCC.js";import{C as k}from"./ComposedChart-B-m8Gamd.js";import{X as K}from"./XAxis-CHi5ekFs.js";import{L as v}from"./Legend-Bnv-eGxR.js";import{B as a}from"./Bar-C715OrF_.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BgJGGReE.js";import"./get-DkFe6FfX.js";import"./Label-DpLIr8P3.js";import"./Text-HBgwxXhs.js";import"./ZIndexLayer-DHBlbpOr.js";import"./index-CpH99_Gg.js";import"./index-fE5nEKXr.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-7mJ5z8zk.js";import"./redux-toolkit.esm-C70gdhA1.js";import"./axisSelectors-DUEtrX9Q.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-DFDTalf4.js";import"./tags-1ets24TJ.js";import"./Layer-BoITS_QW.js";import"./types-SneHRM8y.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-C2AAv-yn.js";import"./index-DmwdfZc5.js";import"./index-3SCA_rO6.js";import"./RechartsWrapper-vGNaY4Hp.js";import"./index-DWDk6xIB.js";import"./fillDefinitions-DnDJUVZY.js";import"./CartesianChart-BRFxclVy.js";import"./chartDataContext-CqJ3cnH6.js";import"./CategoricalChart-Bo-PX7e6.js";import"./Symbols-DGrGF2s2.js";import"./symbol-Bufh0qwT.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-DTlpnaDM.js";import"./Rectangle-DJSy_Z3J.js";import"./useAnimationId-D2AlrX-O.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CK5zJ2OX.js";import"./tooltipContext-BXUwBGqu.js";import"./ErrorBarContext-C8jy3HZz.js";import"./activeStyles-DcW322SJ.js";import"./SetGraphicalItem-CTy48YJ3.js";import"./getZIndexFromUnknown-DKtsb9jE.js";import"./useEffectiveDataKey-DDQg_H61.js";const xe={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},Ee=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
