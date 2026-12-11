import{R as t}from"./iframe-LJm_XL5x.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-DZPmYaaK.js";import{R as l}from"./zIndexSlice-6rLKyanl.js";import{C as x}from"./ComposedChart-BZkmuiPG.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-CL9bD3kt.js";import{L as a}from"./Line-DI5_kghU.js";import{X as c}from"./XAxis-D_RxHks4.js";import{T as g}from"./Tooltip-Ct-D-ABt.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Ca4pVK7J.js";import"./get-DkFe6FfX.js";import"./Label-RWzVirRW.js";import"./Text-CjgnWT2l.js";import"./ZIndexLayer-B7D9Ohhg.js";import"./index-Dye4ps4i.js";import"./index-78ZqCwxm.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-RiOZSGh0.js";import"./redux-toolkit.esm-CkMArQBO.js";import"./axisSelectors-BS-XHQ3q.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-9nOCHKVh.js";import"./tags-1ets24TJ.js";import"./Layer-CDI8KSGp.js";import"./types-D7w6TygR.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-CQ346f-M.js";import"./index-6M-Wf7MQ.js";import"./index-C7gxXl5e.js";import"./RechartsWrapper-NRLibnW_.js";import"./index-DPl4MXck.js";import"./fillDefinitions-B3dkZxs5.js";import"./CartesianChart-BzTHTi0N.js";import"./chartDataContext-Bdn8FCFQ.js";import"./CategoricalChart-BQ_tS3Bp.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-sLMHSwFd.js";import"./Rectangle-c06MnXFA.js";import"./useAnimationId-CogZaPwI.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CvjVjMX5.js";import"./tooltipContext-BZ6W3xc0.js";import"./ErrorBarContext-Bg-KNBEr.js";import"./activeStyles-BPUmxxEl.js";import"./SetGraphicalItem-ChCFU5uJ.js";import"./getZIndexFromUnknown-CKqdl_9O.js";import"./useEffectiveDataKey-rPNB9WhR.js";import"./getRadiusAndStrokeWidthFromDot-DtVWIprs.js";import"./Curve-CZ7gvxYc.js";import"./step-DzcC7qAj.js";import"./path-BBMZd4YL.js";import"./ActivePoints-CJVSbOUu.js";import"./Dot-2o6NG4JT.js";import"./Symbols-CKf5cCf5.js";import"./symbol-CCupY1QW.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-JcOZGm_r.js";import"./Sector-BkntExYD.js";const vt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
