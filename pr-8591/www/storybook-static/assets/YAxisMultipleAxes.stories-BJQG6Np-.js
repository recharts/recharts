import{R as t}from"./iframe-C7OksGVC.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-BaZJYgV1.js";import{R as l}from"./zIndexSlice-CiL0sSmV.js";import{C as x}from"./ComposedChart-Dh3PEaL8.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-DxspKBKO.js";import{L as a}from"./Line-BlFBsPlh.js";import{X as c}from"./XAxis-DbDPnEeV.js";import{T as g}from"./Tooltip-y0BUSRsh.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CXkZUbLH.js";import"./get-DkFe6FfX.js";import"./Label-CCs-Gsvr.js";import"./Text-BDYnsBmv.js";import"./ZIndexLayer-Ci1i8Z75.js";import"./index-RlnYUDMJ.js";import"./index-A1YsO_AI.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-9ecwrGTV.js";import"./redux-toolkit.esm-B07V3gAV.js";import"./axisSelectors-Cg_M-QDm.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-xzZr3Oug.js";import"./tags-1ets24TJ.js";import"./Layer-CYAIr57f.js";import"./types-BVDByU0-.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-Cfv_RqJd.js";import"./index-D-PAThIN.js";import"./index-Bd6pWoWy.js";import"./RechartsWrapper-F3Ay88qj.js";import"./index-CKJVaGKM.js";import"./fillDefinitions-Bz_5fqfQ.js";import"./CartesianChart-8MxDWDzk.js";import"./chartDataContext-CcfvLoA1.js";import"./CategoricalChart-CYF0DSwS.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-D3tRXXI2.js";import"./Rectangle-V5GoO0dl.js";import"./useAnimationId-sdtlKdnD.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CYCA7Czk.js";import"./tooltipContext-8tLh83dp.js";import"./ErrorBarContext-D0HGObyK.js";import"./activeStyles-DGz2MfSk.js";import"./SetGraphicalItem-B-3xM5bo.js";import"./getZIndexFromUnknown-Bgrvra4L.js";import"./useEffectiveDataKey-BdM8sPjI.js";import"./getRadiusAndStrokeWidthFromDot-BzhGp7AM.js";import"./Curve-R6XxYHcy.js";import"./step-BCTc_6uh.js";import"./path-BBMZd4YL.js";import"./ActivePoints-BDspAW0V.js";import"./Dot-NKJpqPVc.js";import"./Symbols-BgggDR45.js";import"./symbol-XGrI5WXs.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-yF-KrBMs.js";import"./Sector-C9UK8Xoz.js";const vt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
