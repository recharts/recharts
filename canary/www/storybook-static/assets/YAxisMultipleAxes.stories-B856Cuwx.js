import{R as t}from"./iframe-4zf67emj.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-DdJVXvXR.js";import{R as l}from"./zIndexSlice-CmnnOi26.js";import{C as x}from"./ComposedChart-CqFDIZGa.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-DUPDaxvQ.js";import{L as a}from"./Line-qg2m5cRz.js";import{X as c}from"./XAxis-P14lHDjg.js";import{T as g}from"./Tooltip-Bl9ZdMEJ.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CihUTLhq.js";import"./get-DkFe6FfX.js";import"./Label-CZvAgb7-.js";import"./Text-BT0ZFNGA.js";import"./ZIndexLayer-DdbU7yhm.js";import"./index-BAEVwyXN.js";import"./index-PxkqdKd3.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-BTopoysG.js";import"./redux-toolkit.esm-DZyS0Lr6.js";import"./axisSelectors-_Vyk1mmq.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-C2NzBTI_.js";import"./tags-1ets24TJ.js";import"./Layer-Bdq-vJFd.js";import"./types-DeALNHLN.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-67Voeft4.js";import"./index-CuWI-LPT.js";import"./index-_cYtadyh.js";import"./RechartsWrapper-Dlp0hNs7.js";import"./index-BA_V5-FP.js";import"./fillDefinitions-B1fP5j6n.js";import"./CartesianChart-BOKfX9HA.js";import"./chartDataContext-Cw639oKW.js";import"./CategoricalChart-DtKeds1M.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-sjWgDQU3.js";import"./Rectangle-BTvEguaH.js";import"./useAnimationId-DSlwhIlk.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-C3MK-2tG.js";import"./tooltipContext-DMnSuHKc.js";import"./ErrorBarContext-B-R0yttX.js";import"./activeStyles-CnGsf2vd.js";import"./SetGraphicalItem-BQTJysrc.js";import"./getZIndexFromUnknown-CrXy-klf.js";import"./useEffectiveDataKey-D3QgqKrQ.js";import"./getRadiusAndStrokeWidthFromDot-rGCVchZp.js";import"./Curve-o8h9uAG7.js";import"./step-CBFZxUxs.js";import"./path-BBMZd4YL.js";import"./ActivePoints-B0pBxpcQ.js";import"./Dot-N9uOT-dQ.js";import"./Symbols-CV-PDJU9.js";import"./symbol-CkIbqGTB.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-CvZ6k83v.js";import"./Sector-BqOlezVX.js";const vt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
      {x,y,z}AxisId on the corresponding graphical element`)),args:d(p)},Kt=["WithLeftAndRightAxes"];var n,m,s;e.parameters={...e.parameters,docs:{...(n=e.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
}`,...(s=(m=e.parameters)==null?void 0:m.docs)==null?void 0:s.source}}};export{e as WithLeftAndRightAxes,Kt as __namedExportsOrder,vt as default};
