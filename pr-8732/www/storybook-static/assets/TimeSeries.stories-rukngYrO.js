import{R as e}from"./iframe-DyFetW5w.js";import{t as m}from"./Time-CZh6Vidc.js";import{X as s}from"./XAxis-2VtJb8pP.js";import{R as h}from"./zIndexSlice-Ddc6C3q0.js";import{C as g}from"./ComposedChart-OKxZ65Mm.js";import{L as x}from"./Line-PqTYCF-B.js";import{t as T,s as A,a as C,b as E,c as M,d as b,e as w,f as D,g as r}from"./diverging-DjXyNMUD.js";import{T as V}from"./Tooltip-DrgRi2h3.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CfRCJV1q.js";import"./get-DkFe6FfX.js";import"./CartesianAxis-BmUBhi8Y.js";import"./tags-1ets24TJ.js";import"./redux-toolkit.esm-B1IpTwdU.js";import"./index-BQ3Rz-tG.js";import"./index-BvtZ_X-6.js";import"./Layer-CPamdrbh.js";import"./Text-B6qlCO7O.js";import"./ZIndexLayer-DrJMaxo1.js";import"./Label-DLByBd9m.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-BHm-uozl.js";import"./types-D9nOFvk5.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-Bp82PSWx.js";import"./index-Cfz7Gbn2.js";import"./index-Cb8suMd7.js";import"./axisSelectors-B0_5qVWY.js";import"./RechartsWrapper-BvSwpmqt.js";import"./index-DFBoAGe5.js";import"./fillDefinitions-DE_A2Ax9.js";import"./CartesianChart-Dz_TJMaw.js";import"./chartDataContext-Cznh_SgX.js";import"./CategoricalChart-Dpx4AEX7.js";import"./useIsDotOffScreen-BjDM4I8G.js";import"./dataEntryStyles-BwPkk0U4.js";import"./Curve-D4ux9yCy.js";import"./step-CWnz5FNz.js";import"./path-BBMZd4YL.js";import"./useAnimationId-ygHi6mF3.js";import"./ActivePoints-BBBtG2oC.js";import"./Dot-DD8vlKik.js";import"./Symbols-C3UFJadN.js";import"./symbol-BowC6ugy.js";import"./activeStyles-7VSGqtIQ.js";import"./ErrorBarContext-St-dJY5v.js";import"./SetGraphicalItem-XUjEkQZI.js";import"./ActiveShapeUtils-BYuE45s0.js";import"./useEffectiveDataKey-BINaR3Xe.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-BK5EEkwD.js";import"./Rectangle-Xfkv4XB0.js";import"./util-Dxo8gN5i.js";import"./Sector-CUporAUv.js";const Ht={component:s},S={render:t=>e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,domain:["auto","auto"]}),e.createElement(x,{dataKey:"y"}))),args:{data:m}},i={...S,parameters:{controls:{include:["type","scale","domain","data"]}},argTypes:{scale:{options:[void 0,"auto","ordinal","time","point","linear"],control:{type:"radio"}},type:{options:[void 0,"category","number"],control:{type:"radio"}}}},k=r(".%L"),O=r(":%S"),K=r("%I:%M"),R=r("%I %p"),F=r("%a %d"),L=r("%b %d"),W=r("%B"),X=r("%Y");function B(t){return A(t)<t?k(t):C(t)<t?O(t):E(t)<t?K(t):M(t)<t?R(t):b(t)<t?w(t)<t?F(t):L(t):D(t)<t?W(t):X(t)}const a={...S,render:t=>{const p=t.data.map(o=>o.x).map(o=>o.valueOf()),n=T().domain([Math.min(...p),Math.max(...p)]).nice(),v={domain:n.domain().map(o=>o.valueOf()),scale:n,type:"number",ticks:n.ticks(5).map(o=>o.valueOf()),tickFormatter:B};return e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,...v}),e.createElement(x,{dataKey:"y"}),e.createElement(V,null)))},parameters:{controls:{include:["data"]}}},It=["DefaultBehaviour","WithD3Scale"];var c,l,u;i.parameters={...i.parameters,docs:{...(c=i.parameters)==null?void 0:c.docs,source:{originalSource:`{
  ...StoryTemplate,
  parameters: {
    controls: {
      include: ['type', 'scale', 'domain', 'data']
    }
  },
  argTypes: {
    scale: {
      options: [undefined, 'auto', 'ordinal', 'time', 'point', 'linear'],
      control: {
        type: 'radio'
      }
    },
    type: {
      options: [undefined, 'category', 'number'],
      control: {
        type: 'radio'
      }
    }
  }
}`,...(u=(l=i.parameters)==null?void 0:l.docs)==null?void 0:u.source}}};var d,f,y;a.parameters={...a.parameters,docs:{...(d=a.parameters)==null?void 0:d.docs,source:{originalSource:`{
  ...StoryTemplate,
  render: (args: Args) => {
    const timeValues = args.data.map(row => row.x);
    // The d3 scaleTime domain requires numeric values
    const numericValues = timeValues.map(time => time.valueOf());
    // With .nice() we extend the domain nicely.
    const timeScale = scaleTime().domain([Math.min(...numericValues), Math.max(...numericValues)]).nice();
    const xAxisArgs: XAxisProps = {
      domain: timeScale.domain().map(date => date.valueOf()),
      // @ts-expect-error we need to wrap the d3 scales in unified interface
      scale: timeScale,
      type: 'number',
      ticks: timeScale.ticks(5).map(date => date.valueOf()),
      tickFormatter: multiFormat
    };
    return <ResponsiveContainer width="100%" height={400}>
        <ComposedChart data={timeData} margin={{
        top: 20,
        right: 20,
        bottom: 20,
        left: 20
      }}>
          <XAxis dataKey="x" {...args} {...xAxisArgs} />
          <Line dataKey="y" />
          <Tooltip />
        </ComposedChart>
      </ResponsiveContainer>;
  },
  parameters: {
    controls: {
      include: ['data']
    }
  }
}`,...(y=(f=a.parameters)==null?void 0:f.docs)==null?void 0:y.source}}};export{i as DefaultBehaviour,a as WithD3Scale,It as __namedExportsOrder,Ht as default};
