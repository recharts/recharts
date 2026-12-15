import{r as f,R as e}from"./iframe-dYBgO_Iy.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-C9v02C4j.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-4p5HS_po.js";import{C as k}from"./ComposedChart-DKX7gXla.js";import{X as K}from"./XAxis-DsX4ZXhM.js";import{L as v}from"./Legend-9H4JBWOw.js";import{B as a}from"./Bar-Dcf6D1l4.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CpwkwYaZ.js";import"./get-DkFe6FfX.js";import"./Label-CePTqmoN.js";import"./Text-CjNn0E8m.js";import"./ZIndexLayer-D5uR-9FC.js";import"./index-tCA4JWly.js";import"./index-Dpkpeymp.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-DK3fntwS.js";import"./redux-toolkit.esm-DlKHFfAs.js";import"./axisSelectors-BmbZpWyf.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-CnjRJJMy.js";import"./tags-1ets24TJ.js";import"./Layer-D_bWLTgy.js";import"./types-DADdezU5.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-BLz9KJXB.js";import"./index-CRnwRvMx.js";import"./index-Ck7NfUXp.js";import"./RechartsWrapper-C5Z_Ve5q.js";import"./index-BgtsyIa6.js";import"./fillDefinitions-Cy1dzaTX.js";import"./CartesianChart-D8YWhH9w.js";import"./chartDataContext-D2GHFbyt.js";import"./CategoricalChart-BjfwnvJF.js";import"./Symbols-Xz84Mwab.js";import"./symbol-sUDWFv_L.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-BK0Vct4E.js";import"./Rectangle-DVGVZ0p2.js";import"./useAnimationId-Dxis5mv-.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DW7w4DS9.js";import"./tooltipContext-C4el1OEo.js";import"./ErrorBarContext-DFSRcx8V.js";import"./activeStyles-BKgL6wrs.js";import"./SetGraphicalItem-DnjScGZk.js";import"./getZIndexFromUnknown-CvvViX03.js";import"./useEffectiveDataKey-CJN-7_jr.js";const xe={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},Ee=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
