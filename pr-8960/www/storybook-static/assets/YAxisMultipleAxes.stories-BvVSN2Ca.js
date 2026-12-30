import{R as t}from"./iframe-DjEsjjeD.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-DrwgToh-.js";import{R as l}from"./zIndexSlice-BUN22SHM.js";import{C as x}from"./ComposedChart-RKedjzIF.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-Ciywf-7X.js";import{L as a}from"./Line-D6l8Vsa3.js";import{X as c}from"./XAxis-DrBOxCES.js";import{T as g}from"./Tooltip-BnVk7Fac.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-By7U30fT.js";import"./get-DkFe6FfX.js";import"./Label-CpPUBAdY.js";import"./Text-C7USCPSF.js";import"./ZIndexLayer-DEaP-Hlr.js";import"./index-51nmizKt.js";import"./index-CJ4Ofh12.js";import"./PolarUtils-CTnnDHZv.js";import"./viewport-D0pbKgUB.js";import"./redux-toolkit.esm-DGkSKs_N.js";import"./zoomAnimationRegistry-ClUZOoCR.js";import"./renderedTicksSlice-D8hDfe74.js";import"./index-CMN38QhF.js";import"./index-C2lj20R4.js";import"./axisSelectors-DX_YMat_.js";import"./diverging-Dlnc71xB.js";import"./CartesianAxis-DNSV1HQW.js";import"./tags-1ets24TJ.js";import"./Layer-CmKqPBI7.js";import"./types-DkM8krWp.js";import"./getTicks-BLh4-UMa.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./RechartsWrapper-BmoaZIPh.js";import"./index-_eoJPofn.js";import"./fillDefinitions-1_vbh9cH.js";import"./CartesianChart-QXeQMyHb.js";import"./chartDataContext-C8ZKTd_y.js";import"./CategoricalChart-fvQthSBq.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-TjUZ-xNO.js";import"./Rectangle-yNf9xGmb.js";import"./useAnimationId-DtKP4ECr.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-C_VGqoip.js";import"./tooltipContext-NK1Ip3GE.js";import"./ErrorBarContext-DHqaMNb9.js";import"./activeRowSelectors-2PaIKXJb.js";import"./activeStyles-BEBYnh03.js";import"./SetGraphicalItem-DnX7t-On.js";import"./getZIndexFromUnknown-C-yvHYMJ.js";import"./useEffectiveDataKey-V_O3tiSR.js";import"./Curve-DcCRvgZc.js";import"./step-P2GXuoDd.js";import"./path-BBMZd4YL.js";import"./ActivePoints-DEAgRwdT.js";import"./Dot-qud5kmFy.js";import"./Symbols-BAgpewd6.js";import"./symbol-CbTAEUJ6.js";import"./useIsDotOffScreen-Cvzg9KLS.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-BPDzYbfT.js";import"./Sector-C5Aspu1i.js";const Lt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
      {x,y,z}AxisId on the corresponding graphical element`)),args:d(p)},Tt=["WithLeftAndRightAxes"];var n,m,s;e.parameters={...e.parameters,docs:{...(n=e.parameters)==null?void 0:n.docs,source:{originalSource:`{
  render: (args: Args) => {
    return <article style={{
      display: 'flex',
      flexDirection: 'column'
    }}>
        <div style={{
        width: '100%'
      }}>
          <ResponsiveContainer width="100%" height={500}>
            <ComposedChart data={pageData}>
              <Bar dataKey="pv" fill="red" yAxisId="right" />
              <Bar dataKey="uv" fill="red" yAxisId="right-mirror" />
              <Line dataKey="amt" fill="green" yAxisId="left" />
              <Line dataKey="amt" fill="green" yAxisId="left-mirror" />

              <XAxis padding={{
              left: 50,
              right: 50
            }} dataKey="name" scale="band" />
              <YAxis {...args} yAxisId="left" orientation="left" domain={['dataMin-20', 'dataMax']} />
              <YAxis {...args} yAxisId="left-mirror" orientation="left" mirror tickCount={8} />
              <YAxis {...args} yAxisId="right" orientation="right" domain={['dataMin-20', 'dataMax']} />
              <YAxis {...args} yAxisId="right-mirror" orientation="right" mirror tickCount={20} />

              <Tooltip />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
        <h4>
          {\`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
      {x,y,z}AxisId on the corresponding graphical element\`}
        </h4>
      </article>;
  },
  args: getStoryArgsFromArgsTypesObject(YAxisArgs)
}`,...(s=(m=e.parameters)==null?void 0:m.docs)==null?void 0:s.source}}};export{e as WithLeftAndRightAxes,Tt as __namedExportsOrder,Lt as default};
