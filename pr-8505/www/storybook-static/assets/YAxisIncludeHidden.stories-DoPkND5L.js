import{r as f,R as e}from"./iframe-BsA5CqBd.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-DzW9XyOx.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-CTZSpi5O.js";import{C as k}from"./ComposedChart-Doexkm7o.js";import{X as K}from"./XAxis-B85BYO7c.js";import{L as v}from"./Legend-Dt1U3Yov.js";import{B as a}from"./Bar-qtyOj72x.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-D0MGdvzl.js";import"./get-cmkoey9f.js";import"./Label-D5k2RUrt.js";import"./Text-DA6eptO8.js";import"./ZIndexLayer-v9oHYZtO.js";import"./index-PunbISYg.js";import"./index-D0TQYY7T.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-Bdyzbo77.js";import"./redux-toolkit.esm-B_8Wiiux.js";import"./axisSelectors-CReshegT.js";import"./diverging-B-lx83Er.js";import"./CartesianAxis-Ci87u8wd.js";import"./Layer-B48BI3jL.js";import"./types-a5VdLqQm.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-aPHagn_p.js";import"./index-D5Xihwx6.js";import"./index-BIzYBGV9.js";import"./RechartsWrapper-Crxvf9tg.js";import"./index-CUhLLS6l.js";import"./fillDefinitions-mS04Aa88.js";import"./CartesianChart-CGtpD0iU.js";import"./chartDataContext-C40hO9Gt.js";import"./CategoricalChart-iNKXwlae.js";import"./Symbols-SIMQor86.js";import"./symbol-DWOeKtWf.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Dl987FLv.js";import"./uniqBy-Dw--HoiA.js";import"./iteratee-DmHjcMYQ.js";import"./isArguments-xMFJhV03.js";import"./dataEntryStyles-Cpzy94PD.js";import"./Rectangle-Dvu9_aSz.js";import"./useAnimationId-D6kfLwxh.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-BtWY_F6n.js";import"./tooltipContext-i7S3vXEH.js";import"./ErrorBarContext-mNJu_IuT.js";import"./activeStyles-BqIozJbk.js";import"./SetGraphicalItem-BMTnOHVc.js";import"./getZIndexFromUnknown-CG51H-Jr.js";import"./useEffectiveDataKey-DYSuUzVX.js";import"./useZoomAwareAnimation-DW6r_wDx.js";import"./omit-CKfyihvB.js";const be={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},Ye=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
