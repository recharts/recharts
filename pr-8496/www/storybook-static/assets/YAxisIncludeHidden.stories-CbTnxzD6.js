import{r as f,R as e}from"./iframe-DMakdxM6.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-BwLFi944.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-DeJ7FYpI.js";import{C as k}from"./ComposedChart-CQO4yAki.js";import{X as K}from"./XAxis-DFsSEinm.js";import{L as v}from"./Legend-VcFFB0VA.js";import{B as a}from"./Bar-CUGvaukg.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BuhghYSj.js";import"./get-cmkoey9f.js";import"./Label-ClCST0FP.js";import"./Text-t0zdh4mb.js";import"./ZIndexLayer-BqYQk_Ku.js";import"./index-BQRSkjZp.js";import"./index-D2qlnCo4.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-B5SFTKLF.js";import"./redux-toolkit.esm-CyUdSqiu.js";import"./axisSelectors-WENo5QRp.js";import"./diverging-BtrbAHDc.js";import"./CartesianAxis-DryXgfbf.js";import"./Layer-BJWww1dk.js";import"./types-CgcVjWWX.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-ChPqYYEo.js";import"./index-B6sUmlMp.js";import"./index-BOWB3x8a.js";import"./RechartsWrapper-Q5H2VfGH.js";import"./index-h0lwOxU2.js";import"./fillDefinitions-CM3HltFv.js";import"./CartesianChart-D3X3ztKr.js";import"./chartDataContext-CKUis0wb.js";import"./CategoricalChart-CMDkm3bl.js";import"./Symbols-DZt94rYS.js";import"./symbol-vAuKqaSP.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cf_Vo_vQ.js";import"./uniqBy-BEEJzgsj.js";import"./iteratee-C_e9uSak.js";import"./isArguments-CWbf9ZD-.js";import"./dataEntryStyles-CEhvDXDn.js";import"./Rectangle-Dhls8Aqj.js";import"./useAnimationId-b11mOlDh.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-Bo4Aw0tR.js";import"./tooltipContext-CKrshda3.js";import"./ErrorBarContext-CwXVfrT9.js";import"./activeStyles-Dxlfootc.js";import"./SetGraphicalItem-DjsQrZIo.js";import"./getZIndexFromUnknown-DXsUfmBI.js";import"./useEffectiveDataKey-ChzkFvqQ.js";import"./useZoomAwareAnimation-Bf1ZBEbX.js";import"./omit-Datvt3ZT.js";const be={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},Ye=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
