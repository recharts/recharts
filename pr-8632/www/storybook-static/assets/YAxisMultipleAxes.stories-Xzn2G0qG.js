import{R as t}from"./iframe-zN14JrNE.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-B14TZKBY.js";import{R as l}from"./zIndexSlice-OhZdp9Nr.js";import{C as x}from"./ComposedChart-CUWkCOD7.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-Ds_K4HiV.js";import{L as a}from"./Line-CEqosu6a.js";import{X as c}from"./XAxis-6c-6Fx1r.js";import{T as g}from"./Tooltip-Bdi8IERU.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DN8Q4a0S.js";import"./get-DkFe6FfX.js";import"./Label-CMMhgTcs.js";import"./Text-CQDqo5PC.js";import"./ZIndexLayer-CZAReSIy.js";import"./index-CgkVAarX.js";import"./index-B6YgcAmF.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-Bunr2M5f.js";import"./redux-toolkit.esm-iaS6tUfF.js";import"./axisSelectors-rvfV3LgQ.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-CkDlzfzr.js";import"./tags-1ets24TJ.js";import"./Layer-CkSQeF9K.js";import"./types-s5GvO1EN.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-hFEcgiaK.js";import"./index-DNHO_Sdj.js";import"./index-DaTFpj1P.js";import"./RechartsWrapper-CxyVY5Sf.js";import"./index-Bj6dmn0v.js";import"./fillDefinitions-lMOEArmz.js";import"./CartesianChart-Cv26Wwnx.js";import"./chartDataContext-DAMOtxbX.js";import"./CategoricalChart-kTp0c58-.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-DDDTDgOu.js";import"./Rectangle-Dc974r7R.js";import"./useAnimationId-DBmrxtDl.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-D9wc2kwz.js";import"./tooltipContext-DZvKbOzC.js";import"./ErrorBarContext-C50I6CaZ.js";import"./activeStyles-D8KZ5dTW.js";import"./SetGraphicalItem-C7be782Q.js";import"./getZIndexFromUnknown-BzylpPUL.js";import"./useEffectiveDataKey-CQ5H4exv.js";import"./getRadiusAndStrokeWidthFromDot-BAWq7xhW.js";import"./Curve-D74xf04_.js";import"./step-GpkvzVNw.js";import"./path-BBMZd4YL.js";import"./ActivePoints-I8MpBU6a.js";import"./Dot-DmolsPIz.js";import"./Symbols-CR5ovuny.js";import"./symbol-B0IPbJZN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-Bw3-8M5T.js";import"./Sector-Ds5XGR2n.js";const vt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
