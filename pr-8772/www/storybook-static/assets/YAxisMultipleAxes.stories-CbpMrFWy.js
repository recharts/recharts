import{R as t}from"./iframe-DabUWUn0.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-BPwpNzP5.js";import{R as l}from"./zIndexSlice-BJf4LB8I.js";import{C as x}from"./ComposedChart-Bk6Fwvof.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-COcl6Rwy.js";import{L as a}from"./Line-BLoR1KhO.js";import{X as c}from"./XAxis-S3XRKnUk.js";import{T as g}from"./Tooltip-CmL4JhRl.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CP-_Zx8e.js";import"./get-DkFe6FfX.js";import"./Label-DVg1Hyrs.js";import"./Text-o32KNi8l.js";import"./ZIndexLayer-s3kuAGpR.js";import"./index-DReIpD8-.js";import"./index-7BpXe_R1.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-B7GeGqTo.js";import"./redux-toolkit.esm-aFg4f_oe.js";import"./axisSelectors-BFlwnFn8.js";import"./diverging-Dlnc71xB.js";import"./CartesianAxis-BatTWWor.js";import"./tags-1ets24TJ.js";import"./Layer-BXURfu4H.js";import"./types-Bmj7yXdv.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-Dr7IC7XW.js";import"./index-De5MHpkT.js";import"./index-CYy92Zzi.js";import"./RechartsWrapper-y_6xbEW8.js";import"./index-DR26ltC9.js";import"./fillDefinitions-CmW6Lr5C.js";import"./CartesianChart-Ao3cbRMz.js";import"./chartDataContext-raOMb37b.js";import"./CategoricalChart-CSqEWlkE.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-MY0h5G2e.js";import"./Rectangle-D3T5mvyr.js";import"./useAnimationId-mbFBB5hc.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-D5rPaoQb.js";import"./tooltipContext-DNuQCCct.js";import"./ErrorBarContext-B_l6D27n.js";import"./activeStyles-BqkwkOTq.js";import"./SetGraphicalItem-BiXE1dYn.js";import"./getZIndexFromUnknown-GDNO1avR.js";import"./useEffectiveDataKey-CG_TwFhd.js";import"./zoomAnimationRegistry-GgC2vKxn.js";import"./Curve-CjbCrn3z.js";import"./step-Bxtj6puZ.js";import"./path-BBMZd4YL.js";import"./ActivePoints-BGbeKY90.js";import"./Dot-CnC99XVb.js";import"./Symbols-D_v5307h.js";import"./symbol-Dw7WqtMj.js";import"./useIsDotOffScreen-C5g14phD.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-BeD_nx4M.js";import"./Sector-DaEVuxB0.js";const Mt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
      {x,y,z}AxisId on the corresponding graphical element`)),args:d(p)},Rt=["WithLeftAndRightAxes"];var n,m,s;e.parameters={...e.parameters,docs:{...(n=e.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
}`,...(s=(m=e.parameters)==null?void 0:m.docs)==null?void 0:s.source}}};export{e as WithLeftAndRightAxes,Rt as __namedExportsOrder,Mt as default};
